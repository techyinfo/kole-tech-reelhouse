import { useRouter } from "@tanstack/react-router";
export function FeedError({ reset }: { reset: () => void }) {
  const router = useRouter();
  return <div className="mx-auto max-w-6xl px-6 py-14"><p>We couldn’t load this feed.</p><button className="mt-4 text-primary" onClick={async () => { await router.invalidate(); reset(); }}>Try again</button></div>;
}
export function FeedNotFound() { return <p className="p-6">This feed page could not be found.</p>; }
