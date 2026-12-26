import { useEffect, useRef, useState } from "react";
import { Calendar, Check, FileText, Mail, MessageCircle } from "lucide-react";

const sides = [
  {
    title: "Digging through email and docs", total: 21, unit: "min", duration: 5000,
    rows: [
      { icon: Calendar, text: "Check the invite to see who's coming", time: 1, color: "#d8cde5" },
      { icon: Mail, text: "Search your inbox for the last thread", time: 4, color: "#b8a0cc" },
      { icon: FileText, text: "Open three docs to find the right version", time: 6, color: "#9473ae" },
      { icon: MessageCircle, text: "Ask a coworker what was said last time", time: 10, color: "#705080" },
    ],
    resultLabel: "What you've got so far",
    result: "Nine open tabs, three versions of the same doc, and a coworker who's at lunch.",
    closing: "21 minutes. And your 2:00 starts in five.",
  },
  {
    title: "Claude with your company brain", total: 40, unit: "sec", duration: 1200,
    rows: [
      { icon: Calendar, text: "Checks who's coming", time: 5 },
      { icon: Mail, text: "Finds the last email thread", time: 10 },
      { icon: FileText, text: "Opens the right version of the doc", time: 10 },
      { icon: MessageCircle, text: "Pulls up what was said last time", time: 15 },
    ],
    resultLabel: "Claude's answer",
    result: "“Your 2:00 is with Dana from the bakery account. They approved the spring order on Tuesday, but the signed form hasn't come back. Last call, they asked about weekly delivery, so have that price ready. Want me to draft a short agenda?”",
    closing: "Your whole team starts from the same place.",
  },
];

export function DiggingRace() {
  const root = useRef<HTMLDivElement>(null);
  // The server and first browser render contain the complete, readable result.
  const [progress, setProgress] = useState([1, 1]);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const cards = Array.from(container.querySelectorAll<HTMLElement>("article"));
    const initial = desktop
      ? (container.getBoundingClientRect().top >= window.innerHeight ? [0, 0] : [1, 1])
      : cards.map((card) => card.getBoundingClientRect().top >= window.innerHeight ? 0 : 1);
    setProgress(initial);
    const started = initial.map((value) => value === 1);
    const frames = new Set<number>();
    const observers: IntersectionObserver[] = [];
    const animate = (indices: number[]) => {
      const start = performance.now();
      const tick = (now: number) => {
        setProgress((current) => current.map((value, index) => indices.includes(index)
          ? Math.min(1, (now - start) / (sides[index]?.duration ?? 5000)) : value));
        if (indices.some((index) => now - start < (sides[index]?.duration ?? 5000))) schedule(tick);
      };
      schedule(tick);
    };
    const schedule = (tick: FrameRequestCallback) => {
      const frame = requestAnimationFrame((now) => { frames.delete(frame); tick(now); });
      frames.add(frame);
    };
    const watch = (element: Element, indices: number[]) => {
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        const pending = indices.filter((index) => !started[index]);
        pending.forEach((index) => { started[index] = true; });
        if (pending.length) animate(pending);
        observer.disconnect();
      }, { threshold: 0.1 });
      observer.observe(element);
      observers.push(observer);
    };
    if (desktop) watch(container, [0, 1]);
    else cards.forEach((card, index) => watch(card, [index]));
    const finish = () => {
      if (reduced.matches) {
        frames.forEach(cancelAnimationFrame);
        observers.forEach((observer) => observer.disconnect());
        setProgress([1, 1]);
      }
    };
    reduced.addEventListener("change", finish);
    return () => {
      frames.forEach(cancelAnimationFrame);
      observers.forEach((observer) => observer.disconnect());
      reduced.removeEventListener("change", finish);
    };
  }, []);

  return (
    <div ref={root} data-testid="digging-race" className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-y-0 mt-6 md:mt-0">
      {sides.map((side, index) => {
        const bright = index === 1;
        const value = progress[index] ?? 1;
        const finished = value === 1;
        let elapsed = 0;
        return (
          <article key={side.title} data-testid={bright ? "race-claude" : "race-digging"} data-finished={finished} className={`min-w-0 rounded-3xl border px-6 py-5 flex flex-col md:grid md:row-span-8 md:grid-rows-subgrid ${bright ? "bg-white border-lbl-orange shadow-lg" : "bg-gray-100 border-gray-200"}`}>
            <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-3 mb-2.5">
              <h3 className="text-xl font-bold text-lbl-ink">{side.title}</h3>
              <div className={`text-5xl leading-none font-bold tabular-nums whitespace-nowrap ${bright ? "text-lbl-orange" : "text-[#705080]"}`}>
                <span className="sr-only">{side.total} {side.unit}</span>
                <span aria-hidden="true">{Math.round(value * side.total)} {side.unit}</span>
              </div>
            </div>
            <div>
              <div className="h-3 rounded-full overflow-hidden flex bg-orange-100" aria-hidden="true">
                {bright ? <div className="h-full bg-lbl-orange origin-left" style={{ width: `${40 / (21 * 60) * 100}%`, transform: `scaleX(${value})` }} /> : side.rows.map((row) => {
                  const start = elapsed;
                  elapsed += row.time;
                  return <div key={row.text} className="h-full" style={{ width: `${row.time / 21 * 100}%`, background: "color" in row ? row.color : "#fc8817", opacity: value * 21 >= elapsed ? 1 : value * 21 > start ? 0.65 : 0.15 }} />;
                })}
              </div>
              <p className={`text-[13px] leading-5 text-gray-500 mt-1 mb-1 min-h-5 ${bright ? "" : "invisible"}`} aria-hidden={!bright}>Drawn to the same scale.</p>
            </div>
            {side.rows.map((row, rowIndex) => {
                const done = value * side.total >= side.rows.slice(0, rowIndex + 1).reduce((sum, item) => sum + item.time, 0);
                const Icon = bright && done ? Check : row.icon;
                return <div key={row.text} className={`grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-2 py-[7px] border-b border-gray-200 last:border-0 text-base ${bright ? "text-gray-700" : "text-gray-500"}`}>
                  <Icon className={`w-5 h-5 ${bright && done ? "text-lbl-orange" : "text-gray-400"}`} aria-hidden="true" />
                  <span>{row.text}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap ${done ? bright ? "bg-orange-100 text-[#b45309]" : "bg-purple-100 text-[#705080]" : "bg-gray-200 text-gray-500"}`}>{row.time} {side.unit}</span>
                </div>;
            })}
            <div className={`rounded-2xl px-4 py-3 mt-3 mb-3 ${bright ? "bg-orange-50" : "bg-white/60"}`} style={{ opacity: finished ? 1 : 0, transition: "opacity 180ms", transitionDuration: value === 0 ? "0ms" : undefined }}>
              <p className="text-sm font-semibold text-gray-500 mb-0.5">{side.resultLabel}</p>
              <p className="text-base leading-6 text-gray-700">{side.result}</p>
            </div>
            <p className="text-lg font-bold text-lbl-ink mt-auto" style={{ opacity: finished ? 1 : 0 }}>{side.closing}</p>
          </article>
        );
      })}
    </div>
  );
}
