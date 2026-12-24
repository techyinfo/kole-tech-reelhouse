import { useState } from "react";
import { Binary, Cpu, RotateCcw } from "lucide-react";
import { BIT_VALUES, BINARY_TARGETS, binaryValue, matchingCards, shuffledDeck } from "@/lib/games";

const buttonClass = "min-h-11 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function GameArcade() {
  const [deck, setDeck] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [bits, setBits] = useState<boolean[]>(Array(8).fill(false));
  const [level, setLevel] = useState(0);
  const [feedback, setFeedback] = useState("");
  const target = BINARY_TARGETS[level] ?? 13;
  const total = binaryValue(bits);
  const complete = level === BINARY_TARGETS.length;
  const mismatch = flipped.length === 2;

  function restartMemory() {
    setDeck(shuffledDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  function flip(index: number) {
    if (mismatch || matched.includes(index) || flipped.includes(index)) return;
    const first = flipped[0];
    if (first === undefined) { setFlipped([index]); return; }
    setMoves((value) => value + 1);
    if (matchingCards(deck, first, index)) {
      setMatched((value) => [...value, first, index]);
      setFlipped([]);
    } else setFlipped([first, index]);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <section aria-labelledby="memory-title" className="rounded-xl border-2 border-foreground bg-card p-5 shadow-pop sm:p-8">
        <div className="flex items-center gap-3 text-primary"><Cpu aria-hidden className="h-5 w-5" /><span className="font-mono text-xs uppercase tracking-widest">01 / Memory</span></div>
        <h2 id="memory-title" className="mt-4 font-display text-3xl font-semibold">Tech Match</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Flip two cards and find matching tech pairs. No clock, no rush. Use touch or your keyboard.</p>
        <div className="mt-6 flex justify-between gap-3 font-mono text-xs"><span>Pairs: {matched.length / 2} / 6</span><span>Moves: {moves}</span></div>
        {deck.length ? <>
          <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
            {deck.map((card, index) => {
              const revealed = matched.includes(index) || flipped.includes(index);
              return <button key={index} type="button" aria-label={`Card ${index + 1}${revealed ? `: ${card}` : ": hidden"}`} aria-pressed={revealed} disabled={matched.includes(index) || flipped.includes(index) || mismatch} onClick={() => flip(index)} className={`aspect-square min-h-14 rounded-sm border font-mono text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${revealed ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary text-secondary-foreground hover:border-primary"}`}>{revealed ? card : "?"}</button>;
            })}
          </div>
          <p role="status" className="mt-4 min-h-6 text-sm">{matched.length === 12 ? `All six pairs found in ${moves} moves!` : mismatch ? "Not a match. Remember these cards, then try again." : "Find the next pair."}</p>
          {mismatch ? <button type="button" className={`${buttonClass} mt-2`} onClick={() => setFlipped([])}>Try next pair</button> : null}
        </> : <div className="rule-grid mt-4 flex min-h-60 items-center justify-center rounded-sm border border-border"><p className="font-mono text-sm text-muted-foreground">Six pairs. One sharp memory.</p></div>}
        <button type="button" onClick={restartMemory} className={`${deck.length ? "mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary" : `${buttonClass} mt-6`}`}><RotateCcw aria-hidden className="h-4 w-4" />{deck.length ? "Restart Tech Match" : "Start Tech Match"}</button>
      </section>

      <section aria-labelledby="binary-title" className="rounded-xl border-2 border-foreground bg-card p-5 shadow-pop sm:p-8">
        <div className="flex items-center gap-3 text-primary"><Binary aria-hidden className="h-5 w-5" /><span className="font-mono text-xs uppercase tracking-widest">02 / Logic</span></div>
        <h2 id="binary-title" className="mt-4 font-display text-3xl font-semibold">Binary Builder</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Computers count with ones and zeros. Turn bits on so their values add up to the target. Solve all five challenges.</p>
        {complete ? <div className="mt-8 border border-primary bg-secondary p-6"><p role="status" className="font-display text-2xl">All five challenges solved!</p><p className="mt-2 text-sm text-muted-foreground">You just built a byte, one bit at a time.</p></div> : <>
          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5"><div><p className="font-mono text-xs text-muted-foreground">TARGET / {level + 1} OF 5</p><p className="mt-2 font-display text-4xl">{target}</p></div><div><p className="font-mono text-xs text-muted-foreground">YOUR VALUE</p><p className="mt-2 font-display text-4xl text-primary">{total}</p></div></div>
          <div className="mt-6 grid grid-cols-4 gap-3">
            {BIT_VALUES.map((value, index) => <button type="button" key={value} aria-label={`Bit ${value}`} aria-pressed={bits[index] ?? false} onClick={() => { setBits((previous) => previous.map((bit, position) => position === index ? !bit : bit)); setFeedback(""); }} className={`min-h-20 rounded-sm border p-2 font-mono focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${bits[index] ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary text-secondary-foreground hover:border-primary"}`}><span className="block text-2xl">{bits[index] ? "1" : "0"}</span><span className="mt-1 block text-xs">+{value}</span></button>)}
          </div>
          <p role="status" className="mt-4 min-h-6 text-sm">{feedback || "Tap a bit to switch it on or off."}</p>
          <button type="button" className={`${buttonClass} mt-3`} onClick={() => { if (total !== target) { setFeedback("Not quite. Add the values of the bits that are on."); return; } setLevel((value) => value + 1); setBits(Array(8).fill(false)); setFeedback("Correct! Try the next target."); }}>Check answer</button>
        </>}
        <button type="button" className="mt-5 flex min-h-11 items-center gap-2 text-sm text-primary" onClick={() => { setLevel(0); setBits(Array(8).fill(false)); setFeedback(""); }}><RotateCcw aria-hidden className="h-4 w-4" />Restart Binary Builder</button>
      </section>
    </div>
  );
}