import { useEffect, useRef, useState } from "react";

/* "Follow one job from bid to closeout" on the construction page.
   Simple at rest: eight tools, one Claude bar, six steps. Detail opens in line, under the bar.
   All of the wording is in TOOLS and STEPS. Logos live in /logos/construction. The job is made up. */

type Tool = { id: string; name: string; logo: string; w: number; word?: string };
type Step = {
  id: string; label: string; tools: string[]; title: string; text: string;
  doc: string; lines: string[]; mark: number; check: string; carry: string;
};

const TOOLS: Tool[] = [
  { id: "bluebeam", name: "Bluebeam", logo: "/logos/construction/bluebeam.svg", w: 88 },
  { id: "hubspot", name: "HubSpot", logo: "/logos/construction/hubspot.svg", w: 76 },
  { id: "salesforce", name: "Salesforce", logo: "/logos/construction/salesforce.svg", w: 48 },
  { id: "m365", name: "Microsoft 365", logo: "/logos/construction/m365.svg", w: 20, word: "Microsoft 365" },
  { id: "procore", name: "Procore", logo: "/logos/construction/procore.svg", w: 88 },
  { id: "smartsheet", name: "Smartsheet", logo: "/logos/construction/smartsheet.svg", w: 90 },
  { id: "sage", name: "Sage", logo: "/logos/construction/sage.svg", w: 54 },
  { id: "trimble", name: "Trimble", logo: "/logos/construction/trimble.svg", w: 84 },
];

const STEPS: Step[] = [
  {
    id: "bid", label: "Bid", tools: ["bluebeam", "hubspot", "m365"],
    title: "Claude reads the bid documents next to your past proposals.",
    text: "It sees that nobody has asked for temporary heat. Your estimator leaves it out of the price and says so in the proposal.",
    doc: "Proposal, page 4", lines: ["Not included in our price:", "Permit fees", "Temporary heat"], mark: 2,
    check: "Your estimator sets the price and signs off.", carry: "Temporary heat isn't in the price.",
  },
  {
    id: "kickoff", label: "Kickoff", tools: ["salesforce", "m365", "procore", "smartsheet"],
    title: "You win the job. Claude turns the bid into a kickoff packet.",
    text: "The project manager starts with everything the estimator knew, including what was left out.",
    doc: "Kickoff packet", lines: ["First submittals due in two weeks", "Order the gym floor early", "Not in the contract: temporary heat"], mark: 2,
    check: "Your project manager reviews it before the kickoff meeting.", carry: "The project manager knows to watch for it.",
  },
  {
    id: "field", label: "Field", tools: ["procore", "m365"],
    title: "The superintendent talks for a minute. Claude writes the daily report.",
    text: "It's January, and the heaters are running. Claude notices they were never in the contract.",
    doc: "Daily report, January 14", lines: ["Crew of 9, framing the east wall", "Two heaters running all day", "Flag: temporary heat is not in the contract"], mark: 2,
    check: "Your superintendent reads it before it's filed.", carry: "Every day the heaters ran is on record.",
  },
  {
    id: "change", label: "Change order", tools: ["m365", "procore"],
    title: "Claude finds every report with heaters in it and drafts the change order.",
    text: "The dates and the page from your proposal are already attached, so nobody has to dig for them.",
    doc: "Change order request 7", lines: ["Temporary heat, January 12 to 29", "Attached: 14 daily reports and proposal page 4", "Waiting for your project manager"], mark: 0,
    check: "Your project manager sets the number and sends it.", carry: "The owner approves change order 7.",
  },
  {
    id: "billing", label: "Billing", tools: ["procore", "sage", "trimble"],
    title: "Claude compares the approved changes with this month's bill.",
    text: "One is missing. The heat was approved, but it never made it onto the bill.",
    doc: "Before you bill", lines: ["Change orders 1 to 6: on the bill", "Change order 7, temporary heat: missing"], mark: 1,
    check: "Your controller adds it and approves the bill.", carry: "The heat is on the bill.",
  },
  {
    id: "closeout", label: "Closeout", tools: ["hubspot", "m365", "procore"],
    title: "Claude gathers the warranties and writes down what the job taught you.",
    text: "The lesson goes where your estimators will see it, so the next bid starts smarter.",
    doc: "Lessons from this job", lines: ["Order gym floors ten weeks out", "Ask about temporary heat on every winter job"], mark: 1,
    check: "Your team decides what goes in the file.", carry: "The next winter bid asks about heat on day one.",
  },
];

const LAST = STEPS.length - 1;
const HOLD = 2800; // how long each step stays up when the whole job plays

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
);

export const JobThread = () => {
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const step = STEPS[at];

  useEffect(() => {
    clearTimeout(timer.current);
    if (!playing) return undefined;
    if (at >= LAST) { setPlaying(false); return undefined; }
    timer.current = setTimeout(() => setAt((n) => n + 1), HOLD);
    return () => clearTimeout(timer.current);
  }, [at, playing]);

  const pick = (i: number) => { setPlaying(false); setAt(i === at ? -1 : i); };
  const go = (i: number) => { setPlaying(false); setAt(i); };
  const play = () => { if (playing) { setPlaying(false); return; } setAt(0); setPlaying(true); };
  const mid = (i: number) => ((i + 0.5) / STEPS.length) * 100;

  return (
    <div className="mx-auto w-full max-w-5xl text-lbl-ink">
      <div className="mb-6 flex flex-col items-center gap-3 text-center">
        <h2 className="text-2xl font-bold md:text-3xl">Follow one job from bid to closeout</h2>
        <p className="max-w-2xl text-base text-gray-700 md:text-lg">Claude connects the tools you already use, so what you learn at the bid is still there on the last day. Click a step, or play the whole job.</p>
        <button type="button" onClick={play} className="mt-1 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-lbl-eggplant bg-white px-5 py-2 text-base font-semibold text-lbl-eggplant transition-colors hover:bg-lbl-eggplant hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lbl-eggplant">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">{playing ? <path d="M5 4h4v12H5zM11 4h4v12h-4z" /> : <path d="M5 3l12 7-12 7z" />}</svg>
          {playing ? "Pause" : at === LAST ? "Play it again" : "Play the whole job"}
        </button>
      </div>

      <div className="rounded-3xl bg-white p-3 shadow-[0_12px_40px_rgba(42,23,72,0.12)] sm:p-6">
        {/* 1. the tools */}
        <p className="mb-2 text-center text-sm font-semibold text-gray-600">Your tools</p>
        <ul className="grid grid-cols-4 gap-1.5 sm:gap-2 md:grid-cols-8">
          {TOOLS.map((t) => {
            const on = !step || step.tools.includes(t.id);
            return (
              <li key={t.id} className={`flex h-12 items-center justify-center rounded-xl border px-1.5 transition-all duration-300 motion-reduce:transition-none sm:h-14 ${step && on ? "border-lbl-eggplant bg-white shadow-md" : "border-gray-200 bg-white"}`}>
                <span className={`flex max-w-full items-center justify-center gap-1 transition-opacity duration-300 motion-reduce:transition-none ${on ? "opacity-100" : "opacity-25 grayscale"}`}>
                  <img src={t.logo} alt={t.name} style={{ width: t.w }} className={`h-auto ${t.word ? "shrink-0" : "max-w-full"}`} />
                  {t.word && <span aria-hidden="true" className="hidden text-[11px] font-semibold leading-tight text-[#505050] sm:block">{t.word}</span>}
                </span>
              </li>
            );
          })}
        </ul>

        {/* wires, on wider screens only */}
        <svg viewBox="0 0 1000 56" preserveAspectRatio="none" className="hidden h-14 w-full md:block" aria-hidden="true">
          {TOOLS.map((t, i) => {
            const x = ((i + 0.5) / TOOLS.length) * 1000, to = step ? mid(at) * 10 : x, on = !!step && step.tools.includes(t.id);
            return <path key={t.id} d={`M${x},0 C${x},34 ${to},22 ${to},56`} fill="none" stroke={on ? "#744c95" : "#e5e0ea"} strokeWidth={on ? 2.5 : 1.5} vectorEffect="non-scaling-stroke" opacity={step && !on ? 0 : 1} style={{ transition: "opacity .25s" }} />;
          })}
        </svg>
        <div className="h-3 md:hidden" />

        {/* 2. Claude, and the six steps of the job */}
        <div className="rounded-2xl bg-lbl-ink px-1.5 pb-4 pt-3 sm:px-0">
          <p className="mb-3 text-center text-sm font-semibold text-white">Claude, connected to the job</p>
          <div className="relative">
            <div className="absolute left-0 right-0 top-[21px] hidden md:block" aria-hidden="true">
              <div className="absolute h-1 rounded-full bg-white/20" style={{ left: `${mid(0)}%`, right: `${100 - mid(LAST)}%` }} />
              <div className="absolute h-1 rounded-full bg-lbl-orange transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ left: `${mid(0)}%`, width: `${at > 0 ? mid(at) - mid(0) : 0}%` }} />
            </div>
            <ol className="relative grid grid-cols-3 gap-y-3 md:grid-cols-6">
              {STEPS.map((s, i) => {
                const done = at >= 0 && i <= at, here = i === at;
                return (
                  <li key={s.id} className="flex justify-center">
                    <button type="button" onClick={() => pick(i)} aria-expanded={here} aria-controls="job-step" className="group flex min-h-11 cursor-pointer w-full flex-col items-center gap-1.5 rounded-xl px-1 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-lbl-orange">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-base font-bold transition-all duration-300 motion-reduce:transition-none ${done ? "border-lbl-orange bg-lbl-orange text-lbl-ink" : "border-white/60 bg-lbl-ink text-white group-hover:border-white group-hover:bg-white group-hover:text-lbl-ink"} ${here ? "ring-4 ring-lbl-orange/35" : ""}`}>{i + 1}</span>
                      <span className={`text-sm leading-tight ${here ? "font-bold" : "font-medium"}`}>{s.label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* 3. what happens at this step, in line */}
        <div id="job-step" aria-live="polite">
          {step && (
            <div key={step.id} className="job-step px-1 pt-5 sm:px-3">
              <div className="grid gap-5 md:min-h-[190px] md:grid-cols-[1.1fr_1fr] md:gap-8">
                <div className="min-h-[212px] md:min-h-0">
                  <p className="text-sm font-semibold text-gray-600">Step {at + 1} of {STEPS.length}: {step.label}</p>
                  <h3 className="mt-1 text-xl font-bold leading-snug">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-gray-700">{step.text}</p>
                  <p className="mt-4 flex items-start gap-2 text-base font-medium text-lbl-ink">
                    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10" cy="6.5" r="3.2" /><path d="M3.8 17c.8-3.4 3.2-5 6.2-5s5.4 1.6 6.2 5" /></svg>
                    <span>{step.check}</span>
                  </p>
                </div>
                <div className="min-h-[178px] self-start rounded-xl border border-gray-200 bg-[#fbfafc] p-4 md:p-5">
                  <p className="border-b border-gray-200 pb-2 text-base font-bold">{step.doc}</p>
                  <ul className="mt-3 space-y-2 text-base">
                    {step.lines.map((l, i) => (
                      <li key={l} className={i === step.mark ? "-mx-2 rounded-md bg-lbl-orange/20 px-2 py-1 font-semibold" : "py-1 text-gray-700"}>{l}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3 rounded-xl bg-lbl-orange/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-base"><span className="font-bold">{at === LAST ? "Goes into your next bid: " : "Carries to the next step: "}</span>{step.carry}</p>
                <button type="button" onClick={() => go(at === LAST ? 0 : at + 1)} className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-lbl-eggplant px-5 py-2 text-base font-semibold text-white transition-colors hover:bg-lbl-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lbl-eggplant">
                  {at === LAST ? "Back to the bid" : `Next: ${STEPS[at + 1]?.label ?? ""}`}<Arrow />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-gray-600">This is an example. The job and its details are made up. How each tool connects depends on your setup, and your people approve the work.</p>
      <style>{`@keyframes jobStep{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.job-step{animation:jobStep .25s ease-out}@media (prefers-reduced-motion:reduce){.job-step{animation:none}}`}</style>
    </div>
  );
};

export default JobThread;
