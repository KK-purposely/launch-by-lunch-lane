import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, Check, Minus, PawPrint, Play, RotateCcw, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

/* One industry box on /industries. "Watch it work" plays a short demo inside the box,
   so nothing pops up and the page never moves. All of the demo wording is in DEMOS. */

export type Vertical = { name: string; audience: string; hook: string; detail: string; tags: string[]; icon: LucideIcon };

type Show = (part: number) => boolean;
type Demo = { ask: string; from: string; steps: [string, string]; done: string; next: string; ink: string; tint: string; parts: number; result: (show: Show) => ReactNode };

const Part = ({ on, className = "", children }: { on: boolean; className?: string; children: ReactNode }) => (
  <div className={`transition-[opacity,transform,translate] duration-500 ease-out motion-reduce:transition-none ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"} ${className}`}>{children}</div>
);

const Apron = () => (
  <svg viewBox="0 0 64 72" className="h-16 w-14" aria-hidden="true">
    <path d="M22 14C22 2 42 2 42 14" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M22 13H42L45 30C52 32 54 36 54 40V64C54 67 52 69 49 69H15C12 69 10 67 10 64V40C10 36 12 32 19 30Z" fill="currentColor" />
    <path d="M17 45H30V57H17ZM34 45H47V57H34Z" fill="none" stroke="#fff" strokeWidth="2" />
    <path d="M10 37L2 42M54 37L62 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex gap-3">
    <span className="w-20 shrink-0 font-semibold" style={{ color: "var(--d-ink)" }}>{label}</span>
    <span className="text-lbl-ink/85">{children}</span>
  </div>
);

const Money = ({ label, amount }: { label: string; amount: string }) => (
  <div className="flex justify-between gap-3 border-b border-black/10 py-0.5 text-lbl-ink/85"><span>{label}</span><span className="tabular-nums">{amount}</span></div>
);

const PLAN = [
  ["Month 1", "Raise prices for new clients."],
  ["Month 2", "Hire and train one person."],
  ["Month 3", "Hand off the Sunday work."],
];

const TOOLS: [string, boolean[]][] = [
  ["Sends text reminders", [true, true, false]],
  ["Syncs with our calendar", [true, true, true]],
  ["Under $200 a month", [false, true, true]],
];

const DEMOS: Record<string, Demo> = {
  "Storefront Studio": {
    from: "You type", ask: "Linen apron, two front pockets, adjustable neck, machine wash, $48.",
    steps: ["Checking your brand voice", "Writing the product listing"],
    done: "Product description", next: "You check it, then post it.",
    ink: "#b21f63", tint: "#fdecf4", parts: 3,
    result: (show) => (
      <div className="flex gap-4">
        <Part on={show(0)} className="flex w-20 shrink-0 items-center justify-center rounded-xl bg-white"><span style={{ color: "var(--d-ink)" }}><Apron /></span></Part>
        <div>
          <Part on={show(1)} className="flex justify-between gap-3 font-bold text-lbl-ink"><span>The Everyday Linen Apron</span><span>$48</span></Part>
          <Part on={show(2)} className="mt-1 text-lbl-ink/85">Two front pockets keep your phone and spoon close. The neck adjusts to fit, and the whole thing goes in the wash.</Part>
        </div>
      </div>
    ),
  },
  "Hospitality House": {
    from: "A guest writes", ask: "Loved the scallops, but we waited 40 minutes with a reservation.",
    steps: ["Reading the whole review", "Writing a reply that sounds like you"],
    done: "Review reply", next: "You check it, then post it.",
    ink: "#b75a06", tint: "#fff4e8", parts: 3,
    result: (show) => (
      <>
        <Part on={show(0)} className="mb-1.5 flex items-center gap-2">
          <span className="flex" role="img" aria-label="3 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4" style={{ color: "var(--d-ink)", fill: i < 3 ? "var(--d-ink)" : "none" }} />)}</span>
          <span className="font-semibold text-lbl-ink">Reply from the owner</span>
        </Part>
        <Part on={show(1)} className="text-lbl-ink/85">I'm so glad you loved the scallops, and I'm sorry about the wait. Nobody with a reservation should stand around for 40 minutes.</Part>
        <Part on={show(2)} className="mt-1 text-lbl-ink/85">Please ask for me next time, and I'll walk you to your table. Sam</Part>
      </>
    ),
  },
  "CEO Mindset": {
    from: "You type", ask: "I want to raise prices, hire one person and stop working Sundays.",
    steps: ["Putting the goals in order", "Building the 90 days"],
    done: "90-day plan", next: "You decide what stays.",
    ink: "#6b3a82", tint: "#f4eef8", parts: 4,
    result: (show) => (
      <>
        <div className="relative grid grid-cols-3 gap-3">
          <span className="absolute left-2 right-6 top-[7px] h-0.5 bg-lbl-lilac" aria-hidden="true" />
          {PLAN.map(([m, t], i) => (
            <Part key={m} on={show(i)}>
              <span className="relative block h-4 w-4 rounded-full border-4 border-white" style={{ background: "var(--d-ink)" }} aria-hidden="true" />
              <span className="mt-1.5 block font-bold" style={{ color: "var(--d-ink)" }}>{m}</span>
              <span className="block text-lbl-ink/85">{t}</span>
            </Part>
          ))}
        </div>
        <Part on={show(3)} className="mt-2 text-lbl-ink"><b>This week:</b> pick the date your new prices start.</Part>
      </>
    ),
  },
  "Creative Collective": {
    from: "Your call notes", ask: "Bakery rebrand. Warm, not cutesy. Launch in April. $12K.",
    steps: ["Sorting your notes", "Filling in the brief"],
    done: "Creative brief", next: "You answer the open question.",
    ink: "#c23a2b", tint: "#fdf0ee", parts: 5,
    result: (show) => (
      <div className="space-y-0.5">
        <Part on={show(0)}><Row label="Project">Bakery rebrand</Row></Part>
        <Part on={show(1)}><Row label="Tone">Warm, not cutesy</Row></Part>
        <Part on={show(2)}><Row label="Launch">April</Row></Part>
        <Part on={show(3)}><Row label="Budget">$12,000</Row></Part>
        <Part on={show(4)} className="!mt-2 rounded-lg bg-white px-3 py-1.5 text-lbl-ink"><b>Still missing:</b> who approves the final logo?</Part>
      </div>
    ),
  },
  "Practice Partner": {
    from: "The vet's notes", ask: "Biscuit, beagle. Dental, 1 tooth out. Soft food 5 days, no hard chews. Recheck 2 wks.",
    steps: ["Reading the visit notes", "Putting it in plain English"],
    done: "Discharge summary", next: "The vet approves it first.",
    ink: "#15703a", tint: "#ecf8f0", parts: 4,
    result: (show) => (
      <div className="space-y-1">
        <Part on={show(0)} className="flex items-center gap-2 font-bold text-lbl-ink"><PawPrint className="h-4 w-4" style={{ color: "var(--d-ink)" }} />Biscuit's going-home list</Part>
        {["Biscuit had a dental cleaning and one tooth removed.", "Feed soft food for 5 days, and skip the hard chews.", "Come back in 2 weeks for a quick recheck."].map((t, i) => (
          <Part key={t} on={show(i + 1)} className="flex gap-2 text-lbl-ink/85"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--d-ink)" }} />{t}</Part>
        ))}
      </div>
    ),
  },
  "Bid Builder": {
    from: "Your walkthrough notes", ask: "Kitchen remodel. Tear-out, 14 cabinets, quartz counters, tile backsplash.",
    steps: ["Pulling prices from your price list", "Writing the bid"],
    done: "Bid, ready to review", next: "You check the numbers, then send.",
    ink: "#8a4304", tint: "#fdf6e0", parts: 5,
    result: (show) => (
      <div>
        <Part on={show(0)}><Money label="Tear-out and haul-away" amount="$3,200" /></Part>
        <Part on={show(1)}><Money label="14 cabinets, installed" amount="$11,900" /></Part>
        <Part on={show(2)}><Money label="Quartz counters" amount="$5,400" /></Part>
        <Part on={show(3)}><Money label="Tile backsplash" amount="$2,100" /></Part>
        <Part on={show(4)} className="flex justify-between pt-1 text-base font-bold text-lbl-ink"><span>Total</span><span className="tabular-nums">$22,600</span></Part>
      </div>
    ),
  },
  "Classroom Copilot": {
    from: "The teacher's notes", ask: "Maya: up two reading levels this term. Rushes word problems. Helps other kids.",
    steps: ["Reading your notes", "Writing it for her family"],
    done: "Progress report", next: "The teacher edits and signs it.",
    ink: "#5b46b0", tint: "#f0eefb", parts: 3,
    result: (show) => (
      <div className="space-y-2">
        {[["Growing", "Maya's reading is up two levels this term."], ["Practicing", "We're working on slowing down for word problems."], ["Shining", "Maya helps other kids when they get stuck."]].map(([l, t], i) => (
          <Part key={l} on={show(i)} className="flex items-start gap-3">
            <span className="w-[5.5rem] shrink-0 rounded-full py-0.5 text-center text-xs font-semibold text-white" style={{ background: "var(--d-ink)" }}>{l}</span>
            <span className="text-lbl-ink/85">{t}</span>
          </Part>
        ))}
      </div>
    ),
  },
  "Deep Dive Lab": {
    from: "You type", ask: "Compare three scheduling tools. We need text reminders, calendar sync and under $200 a month.",
    steps: ["Reading each tool's details", "Lining them up side by side"],
    done: "Competitive scan", next: "You check the sources, then choose.",
    ink: "#2a1748", tint: "#ece8f3", parts: 4,
    result: (show) => (
      <div>
        <div className="grid grid-cols-[1fr_3rem_3rem_3rem] text-center text-xs font-semibold text-lbl-ink/70"><span /><span>Tool A</span><span>Tool B</span><span>Tool C</span></div>
        {TOOLS.map(([label, marks], i) => (
          <Part key={label} on={show(i)} className="grid grid-cols-[1fr_3rem_3rem_3rem] items-center border-b border-black/10 py-1 text-lbl-ink/85">
            <span>{label}</span>
            {marks.map((yes, j) => <span key={j} className="flex justify-center">{yes ? <Check className="h-4 w-4 text-lbl-ink" aria-label="Yes" /> : <Minus className="h-4 w-4 text-lbl-ink/30" aria-label="No" />}</span>)}
          </Part>
        ))}
        <Part on={show(3)} className="pt-1.5 text-lbl-ink"><b>Start with Tool B.</b> It's the only one that does all three.</Part>
      </div>
    ),
  },
};

const ASK = 1, STEP_ONE = 2, STEP_TWO = 3, RESULT = 4;

export function VerticalCard({ v }: { v: Vertical }) {
  const demo = DEMOS[v.name]!;
  const last = RESULT + demo.parts;
  const [open, setOpen] = useState(false);
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!open) { setPhase(0); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase(last); return; }
    setPhase(0);
    const timers = Array.from({ length: last }, (_, i) => i + 1).map((p) =>
      window.setTimeout(() => setPhase(p), p === ASK ? 150 : p < RESULT ? 150 + (p - 1) * 1100 : 3400 + (p - RESULT) * 450));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [open, run, last]);

  const id = `demo-${v.name.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  const drafted = phase >= RESULT;
  const side = (on: boolean) => `[grid-area:1/1] flex flex-col min-w-0 transition-opacity duration-300 motion-reduce:transition-none ${on ? "opacity-100" : "invisible opacity-0"}`;

  return (
    <div className="group relative bg-white rounded-3xl border-2 border-gray-200 p-6 hover:border-lbl-orange hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="flex items-center gap-4 mb-3">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-lbl-ink to-lbl-orange">
          <v.icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-lbl-ink">{v.name}</h3>
          <p className="text-sm text-lbl-ink/60">{v.audience}</p>
        </div>
      </div>

      <div className="grid flex-1 mb-5">
        <div className={side(!open)}>
          <p className="text-lg font-semibold text-lbl-eggplant mb-2">{v.hook}</p>
          <p className="text-lg text-lbl-ink/75 leading-relaxed mb-5">{v.detail}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {v.tags.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-lbl-paper text-lbl-ink border border-gray-200">{t}</span>
            ))}
          </div>
        </div>

        <div id={id} role="region" aria-label={`${v.name} demo: ${demo.done}`} className={`${side(open)} text-sm leading-snug`} style={{ "--d-ink": demo.ink, "--d-tint": demo.tint } as CSSProperties}>
          <Part on={phase >= ASK} className="text-lbl-ink">
            <span className="mr-2 font-semibold" style={{ color: demo.ink }}>{demo.from}:</span>{demo.ask}
          </Part>
          <div className={`my-2 flex h-5 items-center gap-2 font-semibold transition-opacity duration-300 ${phase >= STEP_ONE ? "opacity-100" : "opacity-0"}`} style={{ color: demo.ink }}>
            {drafted ? <Check className="h-4 w-4" /> : <span className="h-2.5 w-2.5 animate-pulse rounded-full" style={{ background: demo.ink }} aria-hidden="true" />}
            {drafted ? demo.done : phase >= STEP_TWO ? demo.steps[1] : demo.steps[0]}
          </div>
          <div className={`flex flex-1 flex-col justify-center rounded-2xl px-4 py-3 transition-opacity duration-500 motion-reduce:transition-none ${drafted ? "opacity-100" : "opacity-0"}`} style={{ background: demo.tint }}>
            {demo.result((part) => phase >= RESULT + part)}
          </div>
          <Part on={phase >= last} className="mt-2 flex flex-wrap justify-between gap-x-4 text-xs text-lbl-ink/70">
            <span className="font-semibold text-lbl-ink">{demo.next}</span><span>Sample details</span>
          </Part>
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex-1 bg-lbl-ink hover:bg-lbl-orange text-white rounded-full transition-colors">
          {open ? <><ArrowLeft className="h-4 w-4" />Back</> : <><Play className="h-4 w-4 fill-current" />Watch it work</>}
        </Button>
        {open && (
          <Button type="button" variant="outline" onClick={() => setRun(run + 1)} className="flex-1 rounded-full border-lbl-ink/20 text-lbl-ink hover:bg-lbl-paper hover:text-lbl-ink">
            <RotateCcw className="h-4 w-4" />Play again
          </Button>
        )}
      </div>
    </div>
  );
}
