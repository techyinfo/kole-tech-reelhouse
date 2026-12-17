import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Globe, MessageSquare, Code2, Settings } from "lucide-react";
import { useAuth } from "./auth-context";
import { supabase } from "@/integrations/supabase/client";
import { listChats, createChat, readChat } from "@/lib/chat.functions";
import { chatEventSchema, type ChatMessage } from "@/lib/chat";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "./ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "./ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "./ai-elements/prompt-input";
import { Shimmer } from "./ai-elements/shimmer";
import { Tool, ToolHeader, ToolContent } from "./ai-elements/tool";
import { Button } from "./ui/button";

export function AIWorkspace({ threadId }: { threadId?: string }) {
  const { ready, session } = useAuth();
  if (!ready)
    return (
      <p className="mx-auto max-w-5xl px-6 py-12" role="status">
        Checking your account…
      </p>
    );
  if (!session)
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Your tech companion
        </p>
        <h1 className="mt-4 font-display text-5xl">AI helper</h1>
        <p className="mt-6 text-muted-foreground">
          Create games step by step, ask tech questions, and search the web with source links. Sign
          in to use the free helper and keep separate, private chats saved to your account.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild>
            <Link to="/auth" search={{ mode: "signup" }}>
              Sign up free
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/auth">Sign in</Link>
          </Button>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          News and videos remain open to everyone.
        </p>
      </div>
    );
  return (
    <SignedInWorkspace
      key={`${session.user.id}:${threadId ?? "new"}`}
      userId={session.user.id}
      {...(threadId ? { threadId } : {})}
    />
  );
}
function SignedInWorkspace({ userId, threadId }: { userId: string; threadId?: string }) {
  const client = useQueryClient();
  const navigate = useNavigate();
  const list = useServerFn(listChats);
  const read = useServerFn(readChat);
  const create = useServerFn(createChat);
  const [draft, setDraft] = useState("");
  const [webSearch, setWebSearch] = useState(true);
  const [status, setStatus] = useState<"ready" | "submitted" | "streaming" | "error">("ready");
  const [error, setError] = useState("");
  const [local, setLocal] = useState<ChatMessage[]>([]);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const stop = useRef<AbortController | null>(null);
  const busy = status === "submitted" || status === "streaming";
  const threads = useInfiniteQuery({
    queryKey: ["ai-chats", userId],
    queryFn: ({ pageParam }) => list({ data: { offset: pageParam } }),
    initialPageParam: 0,
    getNextPageParam: (page) => page.nextOffset ?? undefined,
    retry: false,
  });
  const history = useInfiniteQuery({
    queryKey: ["ai-chat", userId, threadId],
    queryFn: ({ pageParam }) => read({ data: { threadId: threadId ?? "", offset: pageParam } }),
    initialPageParam: 0,
    getNextPageParam: (page) => page.nextOffset ?? undefined,
    enabled: Boolean(threadId),
    retry: false,
  });
  const newChat = useMutation({
    mutationFn: () => create(),
    onSuccess: async (data) => {
      await client.invalidateQueries({ queryKey: ["ai-chats", userId] });
      await navigate({ to: "/ai/$threadId", params: { threadId: data.id } });
    },
    onError: () => setError("Couldn’t create a chat. Please try again."),
  });
  useEffect(() => {
    textarea.current?.focus();
  }, []);
  const saved = history.data?.pages.flatMap((page) => page.messages).reverse() ?? [];
  const messages = [
    ...saved,
    ...local.filter((message) => !saved.some((item) => item.id === message.id)),
  ];
  async function send() {
    const text = draft.trim();
    if (!text || busy || !threadId || history.isPending || history.isError) return;
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text }],
    };
    const assistant: ChatMessage = { id: crypto.randomUUID(), role: "assistant", parts: [] };
    setLocal([userMessage, assistant]);
    setDraft("");
    setError("");
    setStatus("submitted");
    textarea.current?.focus();
    const controller = new AbortController();
    stop.current = controller;
    let success = false;
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) throw new Error("Please sign in again to continue.");
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ threadId, requestId: userMessage.id, text, webSearch }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(
          typeof result.error === "string" ? result.error : "Your message could not be sent.",
        );
      }
      if (!response.body) throw new Error("The answer stream is unavailable.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const chunk = await reader.read();
        buffer += decoder.decode(chunk.value, { stream: !chunk.done });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event = chatEventSchema.parse(JSON.parse(line));
          if (event.type === "error") throw new Error(event.message);
          if (event.type === "text") {
            setStatus("streaming");
            setLocal((current) =>
              current.map((message) =>
                message.id !== assistant.id
                  ? message
                  : {
                      ...message,
                      parts: [
                        {
                          type: "text",
                          text:
                            message.parts
                              .filter((part) => part.type === "text")
                              .map((part) => part.text)
                              .join("") + event.delta,
                        },
                        ...message.parts.filter((part) => part.type !== "text"),
                      ],
                    },
              ),
            );
          }
          if (event.type === "search")
            setLocal((current) =>
              current.map((message) =>
                message.id !== assistant.id
                  ? message
                  : {
                      ...message,
                      parts: [
                        ...message.parts.filter((part) => part.type !== "data-search"),
                        { type: "data-search", data: { status: event.status } },
                      ],
                    },
              ),
            );
          if (event.type === "done") {
            success = true;
            setLocal([userMessage, event.message]);
          }
        }
        if (chunk.done) break;
      }
      if (!success)
        throw new Error(
          "The answer stopped before it was saved. Refresh this chat before sending again.",
        );
      await client.invalidateQueries({ queryKey: ["ai-chat", userId, threadId] });
      await client.invalidateQueries({ queryKey: ["ai-chats", userId] });
      setLocal([]);
      setStatus("ready");
    } catch (failure) {
      setStatus("error");
      setError(
        controller.signal.aborted
          ? "Stopped. Refresh the chat to check what was saved before sending again."
          : failure instanceof Error
            ? failure.message
            : "The answer could not finish. Please refresh the chat.",
      );
      setDraft(text);
    } finally {
      stop.current = null;
      if (
        document.activeElement === document.body ||
        document.activeElement === textarea.current ||
        document.activeElement?.closest('[data-slot="input-group"]')
      )
        textarea.current?.focus();
    }
  }
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[230px_minmax(0,1fr)] md:px-6">
      <aside className="min-w-0 rounded-lg border border-border p-4">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Your private chats
        </p>
        <Button asChild variant="outline" className="mb-3 w-full">
          <Link to="/auth"><Settings className="size-4" aria-hidden="true" />Account settings</Link>
        </Button>
        <Button
          className="w-full"
          disabled={newChat.isPending || busy}
          onClick={() => newChat.mutate()}
        >
          <Plus className="size-4" />
          {newChat.isPending ? "Creating…" : "New chat"}
        </Button>
        {threads.isPending && (
          <p className="mt-4 text-sm" role="status">
            Loading chats…
          </p>
        )}
        {threads.isError && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            Couldn’t load your chats.
          </p>
        )}
        <nav
          aria-label="Your chats"
          className="mt-4 flex gap-2 overflow-x-auto md:max-h-[65vh] md:flex-col md:overflow-y-auto"
        >
          {threads.data?.pages
            .flatMap((page) => page.threads)
            .map((thread) => (
              <Link
                key={thread.id}
                to="/ai/$threadId"
                params={{ threadId: thread.id }}
                aria-current={threadId === thread.id ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-3 text-sm md:shrink ${threadId === thread.id ? "bg-muted text-foreground" : "text-muted-foreground"}`}
              >
                <MessageSquare className="size-4 shrink-0" />
                <span className="max-w-48 truncate">{thread.title}</span>
              </Link>
            ))}
        </nav>
        {threads.hasNextPage && (
          <button
            type="button"
            disabled={threads.isFetchingNextPage}
            className="mt-3 text-sm text-primary"
            onClick={() => threads.fetchNextPage()}
          >
            More chats
          </button>
        )}
      </aside>
      <section className="min-w-0">
        <nav aria-label="Chat tabs" className="mb-5 flex items-center gap-2 overflow-x-auto border-b border-border pb-3">
          <Link to="/ai" activeOptions={{ exact: true }} aria-current={!threadId ? "page" : undefined} className={`shrink-0 rounded-md px-3 py-2 text-sm ${!threadId ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>Chat home</Link>
          {threads.data?.pages.flatMap((page) => page.threads).map((thread) => (
            <Link key={thread.id} to="/ai/$threadId" params={{ threadId: thread.id }} aria-current={threadId === thread.id ? "page" : undefined} className={`max-w-48 shrink-0 truncate rounded-md px-3 py-2 text-sm ${threadId === thread.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{thread.title}</Link>
          ))}
          <Button type="button" variant="outline" size="sm" disabled={newChat.isPending || busy} onClick={() => newChat.mutate()} aria-label="Create new chat tab"><Plus className="size-4" aria-hidden="true" />New chat</Button>
        </nav>
        <div className="mb-5 flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-primary text-primary">
            <Code2 aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-3xl">AI helper</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Games, tech, and answers with sources. Free to use with your account.
            </p>
          </div>
        </div>
        {!threadId ? (
          <div className="rounded-lg border border-border p-8">
            <h2 className="font-display text-2xl">What will you learn next?</h2>
            <p className="mt-4 text-muted-foreground">
              Start a chat to build your first game, troubleshoot a device, or explore the latest
              technology. Each chat has its own saved history.
            </p>
            <Button className="mt-6" onClick={() => newChat.mutate()} disabled={newChat.isPending}>
              Start a new chat
            </Button>
          </div>
        ) : (
          <>
            <h2 className="mb-3 truncate text-sm font-medium">
              {history.data?.pages[0]?.thread.title ?? "Your chat"}
            </h2>
            {history.isPending && <p role="status">Loading messages…</p>}
            {history.isError && (
              <p role="alert" className="text-destructive">
                {history.error.message}
              </p>
            )}
            <Conversation className="h-[46vh] min-h-72 rounded-lg border border-border md:h-[52vh]">
              <ConversationContent>
                {history.hasNextPage && (
                  <button
                    type="button"
                    disabled={history.isFetchingNextPage}
                    className="text-sm text-primary"
                    onClick={() => history.fetchNextPage()}
                  >
                    Load earlier messages
                  </button>
                )}
                {messages.length === 0 && !history.isPending && !history.isError && (
                  <div className="py-8">
                    <h3 className="font-display text-xl">Start with a question</h3>
                    <div className="mt-5 grid gap-3">
                      {[
                        "Help me create my first browser game step by step",
                        "Explain how a graphics card works",
                        "Search the web for the latest Godot game engine release",
                      ].map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          className="rounded-md border border-border p-3 text-left text-sm"
                          onClick={() => {
                            setDraft(prompt);
                            textarea.current?.focus();
                          }}
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {messages.map((message) => (
                  <Message key={message.id} from={message.role}>
                    <MessageContent
                      className={
                        message.role === "user"
                          ? "max-w-full bg-primary! text-primary-foreground!"
                          : "max-w-full bg-transparent!"
                      }
                    >
                      {message.parts.map((part, index) =>
                        part.type === "text" ? (
                          <MessageResponse key={index}>{part.text}</MessageResponse>
                        ) : part.type === "source-url" ? (
                          <a
                            key={index}
                            href={part.url}
                            target="_blank"
                            rel="noreferrer"
                            className="my-2 flex items-start gap-2 text-sm text-primary underline"
                          >
                            <Globe className="mt-0.5 size-4 shrink-0" />
                            {part.title || part.url}
                          </a>
                        ) : (
                          <Tool key={index} defaultOpen={false}>
                            <ToolHeader
                              type="tool-web-search"
                              title="Web search"
                              state={
                                part.data.status === "running"
                                  ? "input-available"
                                  : part.data.status === "failed"
                                    ? "output-error"
                                    : "output-available"
                              }
                            />
                            <ToolContent>
                              <p className="text-sm">
                                {part.data.status === "running"
                                  ? "Looking for current information."
                                  : part.data.status === "failed"
                                    ? "Search or the answer did not complete."
                                    : "Searched the web. Source links appear with the answer."}
                              </p>
                            </ToolContent>
                          </Tool>
                        ),
                      )}
                      {message.role === "assistant" && message.parts.length === 0 && busy && (
                        <Shimmer>Thinking…</Shimmer>
                      )}
                    </MessageContent>
                  </Message>
                ))}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>
            <div className="mt-4">
              <PromptInput onSubmit={() => send()}>
                <PromptInputTextarea
                  ref={textarea}
                  aria-label="Ask about games or tech"
                  placeholder="Ask about games or tech…"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={8000}
                  disabled={busy || history.isPending || history.isError}
                  className="min-h-24"
                />
                <PromptInputFooter>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={webSearch}
                      disabled={busy}
                      onChange={(event) => setWebSearch(event.target.checked)}
                    />
                    Search the web
                  </label>
                  <PromptInputSubmit
                    className="ml-auto"
                    status={status}
                    disabled={!busy && (!draft.trim() || history.isPending || history.isError)}
                    onStop={() => stop.current?.abort()}
                  />
                </PromptInputFooter>
              </PromptInput>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              AI can make mistakes. Check sources and test code. Uses the latest 20 messages for
              context. Don’t share passwords or login codes.
            </p>
          </>
        )}
        {error && (
          <div role="alert" className="mt-4 text-sm text-destructive">
            <p>{error}</p>
            {threadId && (
              <button
                type="button"
                className="mt-2 underline"
                onClick={async () => {
                  await history.refetch();
                  setLocal([]);
                  setError("");
                  setStatus("ready");
                }}
              >
                Refresh chat
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
