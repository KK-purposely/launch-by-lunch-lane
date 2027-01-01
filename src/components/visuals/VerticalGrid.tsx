import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, FileText, Flag, Minus, PawPrint, Play, RotateCcw, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

/* The industry boxes on /industries. "Watch it work" plays a demo inside the box:
   messy notes go in, three files get checked, three finished pieces come out on tabs,
   and one thing gets caught. The box grows downward, and the page never scrolls.
   All of the demo wording is in DEMOS. Every example is made up. */

export type Vertical = { name: string; audience: string; hook: string; detail: string; tags: string[]; icon: LucideIcon; link?: { label: string; href: string; button?: boolean | undefined } | undefined };

type Piece = { tab: string; title: string; body: ReactNode[] };
type Demo = { from: string; ask: string; files: string[]; pieces: Piece[]; caught: string; next: string; ink: string; tint: string };

const INK: CSSProperties = { color: "var(--d-ink)" };
const INK_BG: CSSProperties = { background: "var(--d-ink)" };

const Part = ({ on, className = "", children }: { on: boolean; className?: string; children: ReactNode }) => (
  <div className={`transition-[opacity,transform,translate] duration-500 ease-out motion-reduce:transition-none ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"} ${className}`}>{children}</div>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex gap-3">
    <span className="w-[5.25rem] shrink-0 font-semibold" style={INK}>{label}</span>
    <span className="min-w-0">{children}</span>
  </div>
);

const Money = ({ label, amount, total = false }: { label: string; amount: string; total?: boolean }) => (
  <div className={`flex justify-between gap-3 ${total ? "pt-0.5 text-base font-bold text-lbl-ink" : "border-b border-black/10 pb-1"}`}><span>{label}</span><span className="tabular-nums">{amount}</span></div>
);

const Tick = ({ children }: { children: ReactNode }) => (
  <div className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" style={INK} aria-hidden="true" /><span>{children}</span></div>
);

const Text = ({ when, children }: { when: string; children: ReactNode }) => (
  <div>
    <span className="text-xs font-semibold" style={INK}>{when}</span>
    <div className="mt-0.5 w-fit max-w-full rounded-2xl rounded-tl-sm bg-white px-3 py-1.5">{children}</div>
  </div>
);

const Bar = ({ label, value, max, note }: { label: string; value: number; max: number; note: string }) => (
  <div>
    <div className="flex justify-between gap-3"><span>{label}</span><span className="font-semibold text-lbl-ink">{note}</span></div>
    <div className="mt-1 h-2 rounded-full bg-white"><div className="h-2 rounded-full" style={{ ...INK_BG, width: `${(value / max) * 100}%` }} /></div>
  </div>
);

const Weeks = ({ label, from, to }: { label: string; from: number; to: number }) => (
  <div className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
    <span>{label}</span>
    <div className="grid grid-cols-6 gap-1">
      {[1, 2, 3, 4, 5, 6].map((w) => <span key={w} className={`h-4 rounded ${w >= from && w <= to ? "" : "bg-white"}`} style={w >= from && w <= to ? INK_BG : undefined} />)}
    </div>
  </div>
);

const Compare = ({ label, cells }: { label: string; cells: (string | boolean)[] }) => (
  <div className="grid grid-cols-[1fr_3.25rem_3.25rem_3.25rem] items-center border-b border-black/10 pb-1">
    <span>{label}</span>
    {cells.map((c, i) => (
      <span key={i} className="flex justify-center tabular-nums">
        {typeof c === "string" ? c : c ? <Check className="h-4 w-4 text-lbl-ink" aria-label="Yes" /> : <Minus className="h-4 w-4 text-lbl-ink/30" aria-label="No" />}
      </span>
    ))}
  </div>
);

const Apron = () => (
  <svg viewBox="0 0 64 72" className="h-16 w-14" aria-hidden="true">
    <path d="M22 14C22 2 42 2 42 14" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M22 13H42L45 30C52 32 54 36 54 40V64C54 67 52 69 49 69H15C12 69 10 67 10 64V40C10 36 12 32 19 30Z" fill="currentColor" />
    <path d="M17 45H30V57H17ZM34 45H47V57H34Z" fill="none" stroke="#fff" strokeWidth="2" />
    <path d="M10 37L2 42M54 37L62 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const DEMOS: Record<string, Demo> = {
  "Construction Crew": {
    from: "The superintendent says", ask: "Oak Street, Tuesday. Crew of 11. Framed the north side of the second floor. Rain from 1 to 3, lost two hours. The duct on M-201 runs right through the beam on S-201.",
    files: ["Drawings", "Job schedule", "Contract"],
    ink: "#2b2b2b", tint: "#ffe79a",
    pieces: [
      { tab: "Daily report", title: "Daily report: Oak Street, Tuesday", body: [
        <Row label="Crew">11 on site</Row>,
        <Row label="Work">Framed the north side of the second floor.</Row>,
        <Row label="Weather">Rain from 1:00 to 3:00. Two hours lost.</Row>,
        <Row label="Problem">A duct and a beam are in the same spot on the second floor. RFI 14 is drafted.</Row>,
        <Row label="Safety"><span className="rounded bg-white px-2 py-0.5 font-semibold text-lbl-ink">You didn't say. Add it before you file.</span></Row>,
      ] },
      { tab: "RFI", title: "RFI 14: duct and beam in the same spot", body: [
        <Row label="To">The architect</Row>,
        <Row label="Question">M-201 shows a duct running through the beam on S-201. Which one moves, and where does it go?</Row>,
        <Row label="Attached">Sheets M-201 and S-201</Row>,
        <Row label="Answer by">This Friday</Row>,
        <Row label="If it's late">Ductwork can't start next Wednesday as planned.</Row>,
      ] },
      { tab: "Owner update", title: "To the owner: where Oak Street stands", body: [
        <Bar label="Foundation" value={100} max={100} note="Done" />,
        <Bar label="Framing" value={65} max={100} note="65%" />,
        <p>We lost two hours to rain on Tuesday. The schedule still has three weather days left, so the finish date hasn't moved.</p>,
        <p>One question is with the architect: a duct and a beam are in the same spot on the second floor. We asked for an answer by Friday.</p>,
      ] },
    ],
    caught: "Ductwork starts in 8 days, but the contract gives the architect 10 days to answer. Send the RFI today, and call.",
    next: "Your project manager checks all three, then sends.",
  },
  "Storefront Studio": {
    from: "You type", ask: "New linen apron, $48. Two front pockets, adjustable neck, machine wash. Comes in oat and navy. Launching March 1.",
    files: ["Brand voice guide", "Past promos", "Vendor orders"],
    ink: "#b21f63", tint: "#fdecf4",
    pieces: [
      { tab: "Listing", title: "The Everyday Linen Apron, $48", body: [
        <div className="flex gap-4">
          <span className="flex w-20 shrink-0 items-center justify-center rounded-xl bg-white" style={INK}><Apron /></span>
          <p>Two front pockets keep your phone and spoon close. The neck adjusts to fit you, and the whole thing goes in the wash when dinner gets messy.</p>
        </div>,
        <Tick>Linen, in oat or navy</Tick>,
        <Tick>Adjustable neck, two front pockets</Tick>,
        <Tick>Machine washable</Tick>,
        <p><b className="text-lbl-ink">Google title:</b> Linen Apron with Pockets, Machine Washable</p>,
      ] },
      { tab: "Promo plan", title: "Two weeks of launch promos", body: [
        <Row label="March 1">Email your list: "The apron you'll reach for first."</Row>,
        <Row label="March 4">Instagram: oat and navy, side by side, on two cooks.</Row>,
        <Row label="March 9">Email: three ways customers are wearing it.</Row>,
        <Row label="March 14">Reminder, only to people who clicked and didn't buy.</Row>,
        <p className="rounded-lg bg-white px-3 py-1.5"><b className="text-lbl-ink">Left out:</b> anyone who already bought the apron.</p>,
      ] },
      { tab: "Vendor email", title: "To Dana: apron order for March 1", body: [
        <p>Hi Dana,</p>,
        <p>We're launching the linen apron on March 1. Could you get us 40 in oat and 40 in navy by February 24?</p>,
        <p>The last order took 12 days, so I'd like to place this one by February 12. If that's tight, please let me know this week.</p>,
        <p>Thanks, Priya</p>,
      ] },
    ],
    caught: "Your last order took 12 days to arrive. Order by February 12 to be stocked for March 1.",
    next: "You check all three, then send.",
  },
  "Hospitality House": {
    from: "A guest writes", ask: "3 stars. Loved the scallops, but we waited 40 minutes on Saturday with a 7:00 reservation. Jen",
    files: ["Reservations", "Recent reviews", "Staff schedule"],
    ink: "#a94f00", tint: "#fff1e0",
    pieces: [
      { tab: "Reply", title: "Reply from the owner", body: [
        <span className="flex" role="img" aria-label="3 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4" style={{ ...INK, fill: i < 3 ? "var(--d-ink)" : "none" }} />)}</span>,
        <p>Jen, I'm so glad you loved the scallops, and I'm sorry about the wait. You had a 7:00 table and we didn't seat you until 7:40. That's on us.</p>,
        <p>I'm changing how we run the door on Saturdays. Please ask for me next time, and I'll walk you to your table myself.</p>,
        <p>Sam, owner</p>,
      ] },
      { tab: "Trends", title: "What 24 guests mentioned this month", body: [
        <Bar label="Loved the food" value={18} max={24} note="18 guests" />,
        <Bar label="Friendly service" value={11} max={24} note="11 guests" />,
        <Bar label="Waited too long" value={6} max={24} note="6 guests" />,
        <p>The food is doing its job. The door is where you lose stars.</p>,
      ] },
      { tab: "Staffing", title: "This Saturday at the door", body: [
        <Row label="5 to 9">Marcus hosts, same as now.</Row>,
        <Row label="6:30 to 8">Add Lena as second host for the rush.</Row>,
        <Row label="10 min wait">Offer waiting guests a seat at the bar.</Row>,
        <Row label="15 min wait">Tell Sam, so an owner says hello.</Row>,
        <p className="rounded-lg bg-white px-3 py-1.5"><b className="text-lbl-ink">Adds:</b> 1.5 hours to Saturday's schedule.</p>,
      ] },
    ],
    caught: "Five of the six wait complaints came from Saturdays between 7:00 and 8:00, when one host is on.",
    next: "You check the reply, then post it.",
  },
  "CEO Mindset": {
    from: "You type", ask: "I want to raise prices, hire one person and stop working Sundays. I don't know what to do first.",
    files: ["Last year's sales", "Client list", "Your calendar"],
    ink: "#6b3a82", tint: "#f4eef8",
    pieces: [
      { tab: "90-day plan", title: "What to do first, second and third", body: [
        <Row label="Month 1">New prices for new clients. Write the job post and start interviews.</Row>,
        <Row label="Month 2">Hire and train one person. Tell current clients about the new price.</Row>,
        <Row label="Month 3">Hand off invoices, scheduling and payroll. Take your Sundays back.</Row>,
        <p className="rounded-lg bg-white px-3 py-1.5"><b className="text-lbl-ink">This week:</b> pick the date your new prices start.</p>,
      ] },
      { tab: "Pricing", title: "What the increase looks like", body: [
        <div className="grid grid-cols-[1fr_4rem_4rem] text-right text-xs font-semibold" style={INK}><span /><span>Now</span><span>New</span></div>,
        ...[["Monthly plan", "$850", "$950"], ["New client setup", "$1,200", "$1,400"], ["Extra hours", "$110", "$125"]].map(([a, b, c]) => (
          <div className="grid grid-cols-[1fr_4rem_4rem] border-b border-black/10 pb-1 text-right tabular-nums"><span className="text-left">{a}</span><span>{b}</span><b className="text-lbl-ink">{c}</b></div>
        )),
        <p>With all 18 monthly clients, that's <b className="text-lbl-ink">$1,800 more a month.</b> If one leaves, you still come out ahead.</p>,
      ] },
      { tab: "Client script", title: "How to tell your clients", body: [
        <p><b className="text-lbl-ink">Say this:</b> "On April 1, the monthly plan goes to $950. Nothing changes before then. I wanted you to hear it from me first."</p>,
        <p><b className="text-lbl-ink">If they push back:</b> "I understand. Let's look at what we could take off your plan to keep it close to what you pay now."</p>,
        <p><b className="text-lbl-ink">Call first:</b> your five longest clients. Email the rest the same day.</p>,
      ] },
    ],
    caught: "Invoices, scheduling and payroll fill most of your Sundays. Hire for those three first.",
    next: "You decide what stays.",
  },
  "Creative Collective": {
    from: "Your call notes", ask: "Rosa, bakery rebrand. Warm, not cutesy. Launch April 12. $12K. Wants logo, menus, boxes, maybe a website?",
    files: ["Call transcript", "Your rates", "Past projects"],
    ink: "#0b6b75", tint: "#e6f5f6",
    pieces: [
      { tab: "Brief", title: "Creative brief: Rosa's bakery", body: [
        <Row label="Goal">Look like the neighborhood bakery it already is.</Row>,
        <Row label="Audience">Regulars first, then weekend visitors.</Row>,
        <Row label="Tone">Warm and plain. No cartoons, no script fonts.</Row>,
        <Row label="Making">Logo, menus, boxes and bags.</Row>,
        <Row label="Launch">April 12</Row>,
        <Row label="To settle">Who approves the final logo?</Row>,
      ] },
      { tab: "Scope", title: "Scope and price", body: [
        <Money label="Logo and brand colors" amount="$5,200" />,
        <Money label="Menus" amount="$2,300" />,
        <Money label="Boxes and bags" amount="$3,900" />,
        <Money label="Total" amount="$11,400" total />,
        <p>Includes two rounds of changes. A third round is billed hourly.</p>,
        <p className="rounded-lg bg-white px-3 py-1.5"><b className="text-lbl-ink">Phase two:</b> website, from $6,500.</p>,
      ] },
      { tab: "Calendar", title: "Twelve weeks to launch", body: [
        <Row label="January 18">Kickoff with Rosa</Row>,
        <Row label="February 1">Three logo directions</Row>,
        <Row label="February 15">Final logo approved</Row>,
        <Row label="March 8">Menus and boxes to Rosa</Row>,
        <Row label="March 22">Files to the printer</Row>,
        <Row label="April 12">Launch</Row>,
      ] },
    ],
    caught: "The website won't fit in $12K. Name it as phase two now, before Rosa assumes it's included.",
    next: "You edit the brief, then share it.",
  },
  "Practice Partner": {
    from: "The vet's notes", ask: "Biscuit, beagle, 6 yrs. Dental, 1 tooth out. Woke up fine. Soft food 5 days, no hard chews. Recheck 2 wks.",
    files: ["Visit record", "Your templates", "Appointment book"],
    ink: "#15703a", tint: "#ecf8f0",
    pieces: [
      { tab: "Going home", title: "Biscuit's going-home list", body: [
        <div className="flex gap-2"><PawPrint className="mt-0.5 h-4 w-4 shrink-0" style={INK} aria-hidden="true" /><span>Biscuit had a dental cleaning and one tooth removed, and woke up fine.</span></div>,
        <Tick>Feed soft food for 5 days.</Tick>,
        <Tick>Skip hard chews until the recheck.</Tick>,
        <Tick>Come back in 2 weeks so we can look at the spot.</Tick>,
        <Tick>Call us if Biscuit stops eating or you see bleeding.</Tick>,
      ] },
      { tab: "SOAP note", title: "SOAP note, ready for the chart", body: [
        <Row label="Subjective">Six-year-old beagle, in for a dental.</Row>,
        <Row label="Objective">Cleaning done. One tooth removed. Woke up fine.</Row>,
        <Row label="Assessment"><span className="rounded bg-white px-2 py-0.5 font-semibold text-lbl-ink">Left blank for the vet</span></Row>,
        <Row label="Plan">Soft food 5 days. No hard chews. Recheck in 2 weeks.</Row>,
        <p className="rounded-lg bg-white px-3 py-1.5">It won't guess at a diagnosis. <b className="text-lbl-ink">That part is yours.</b></p>,
      ] },
      { tab: "Reminders", title: "Three texts to Biscuit's family", body: [
        <Text when="Tomorrow, 10:00">How is Biscuit eating today? Reply here if anything looks off.</Text>,
        <Text when="Day 5">Today is the last soft food day. Still no hard chews, please.</Text>,
        <Text when="Day 12">Biscuit's recheck is in two days. Reply if you need a new time.</Text>,
      ] },
    ],
    caught: "The recheck isn't booked yet. There's an opening in two weeks, Thursday at 9:30.",
    next: "The vet approves it first.",
  },
  "Bid Builder": {
    from: "Your walkthrough notes", ask: "Alvarez kitchen, house built 1962. Tear-out, 14 cabinets, quartz counters, 32 sq ft tile backsplash. Start in March.",
    files: ["Price list", "Past kitchen jobs", "Your terms"],
    ink: "#b42318", tint: "#fdeeec",
    pieces: [
      { tab: "Bid", title: "Alvarez kitchen remodel", body: [
        <Money label="Tear-out and haul-away" amount="$3,200" />,
        <Money label="14 cabinets, installed" amount="$11,900" />,
        <Money label="Quartz counters" amount="$5,400" />,
        <Money label="Tile backsplash, 32 sq ft" amount="$2,100" />,
        <Money label="Total" amount="$22,600" total />,
        <p>30% deposit to start: $6,780. Price good for 30 days.</p>,
      ] },
      { tab: "Sub scope", title: "Scope for your tile sub", body: [
        <Tick>Set, grout and seal 32 sq ft of backsplash.</Tick>,
        <Tick>Clean up daily and haul away the scraps.</Tick>,
        <Row label="Not yours">Drywall repair and electrical.</Row>,
        <Row label="On site">Week 6, after the counters are in.</Row>,
        <Row label="Send first">Insurance certificate and a fixed price.</Row>,
      ] },
      { tab: "Schedule", title: "Six weeks, starting in March", body: [
        <div className="grid grid-cols-[6.5rem_1fr] gap-3 text-xs font-semibold" style={INK}><span>Week</span><span className="grid grid-cols-6 gap-1 text-center">{[1, 2, 3, 4, 5, 6].map((w) => <span key={w}>{w}</span>)}</span></div>,
        <Weeks label="Tear-out" from={1} to={1} />,
        <Weeks label="Cabinets" from={2} to={3} />,
        <Weeks label="Counters" from={4} to={5} />,
        <Weeks label="Tile" from={6} to={6} />,
        <p>Counters get measured after the cabinets are in, so two weeks are set aside for them.</p>,
      ] },
    ],
    caught: "The house was built before 1978, so lead paint rules can apply to the tear-out. That isn't priced yet.",
    next: "You check the numbers, then send.",
  },
  "Classroom Copilot": {
    from: "The teacher's notes", ask: "Maya, grade 4. Up two reading levels this term. Rushes word problems. Helps other kids.",
    files: ["Grade book", "Class notes", "Report format"],
    ink: "#2453b8", tint: "#eaf0fd",
    pieces: [
      { tab: "Report", title: "Maya's progress report", body: [
        <Row label="Growing">Maya's reading is up two levels this term.</Row>,
        <Row label="Practicing">Slowing down on word problems. Maya knows the math, and rushing is what costs the points.</Row>,
        <Bar label="Math facts" value={92} max={100} note="92%" />,
        <Bar label="Word problems" value={64} max={100} note="64%" />,
        <Row label="Shining">Maya helps classmates when they get stuck.</Row>,
      ] },
      { tab: "Family email", title: "To Maya's family", body: [
        <p>Hi Elena,</p>,
        <p>Maya had a strong term. Reading is up two levels, and Maya is often the one helping a classmate who's stuck.</p>,
        <p>We're working on slowing down for word problems. At home, ask Maya to read the question out loud and say what it's asking before solving it. Ten minutes, twice a week, is plenty.</p>,
        <p>Ms. Ortiz</p>,
      ] },
      { tab: "Lesson", title: "Small group: slow down and solve", body: [
        <Row label="5 minutes">Read one problem out loud. Circle what it's asking.</Row>,
        <Row label="10 minutes">Two problems with a partner. Say the plan before you solve.</Row>,
        <Row label="5 minutes">One problem alone. Write how you know.</Row>,
        <p className="rounded-lg bg-white px-3 py-1.5"><b className="text-lbl-ink">You need:</b> four word problems and highlighters.</p>,
      ] },
    ],
    caught: "Four other students lose points on the same kind of problem. This lesson works for all five.",
    next: "The teacher edits and signs it.",
  },
  "Deep Dive Lab": {
    from: "You type", ask: "Compare three scheduling tools for our 12 people. We need text reminders, calendar sync and under $200 a month.",
    files: ["Tool websites", "48 reviews", "Your must-haves"],
    ink: "#2a1748", tint: "#ece8f3",
    pieces: [
      { tab: "Side by side", title: "Three tools, your must-haves", body: [
        <div className="grid grid-cols-[1fr_3.25rem_3.25rem_3.25rem] text-center text-xs font-semibold"><span /><span>Tool A</span><span>Tool B</span><span>Tool C</span></div>,
        <Compare label="Text reminders" cells={[true, true, false]} />,
        <Compare label="Calendar sync" cells={[true, true, true]} />,
        <Compare label="Cost for 12" cells={["$228", "$168", "$132"]} />,
        <Compare label="No contract" cells={[false, true, true]} />,
        <Compare label="Meets all your needs" cells={[false, true, false]} />,
      ] },
      { tab: "Reviews", title: "What 48 users say", body: [
        <Row label="Tool A">Setup gets praise. Being locked in for a year gets the complaints.</Row>,
        <Row label="Tool B">People like the reminders. Some say support takes a day to answer.</Row>,
        <Row label="Tool C">Simple and cheap. People miss having text reminders.</Row>,
        <p className="rounded-lg bg-white px-3 py-1.5"><b className="text-lbl-ink">Read for this:</b> 21 reviews of Tool A, 16 of B and 11 of C.</p>,
      ] },
      { tab: "Memo", title: "Recommendation: start with Tool B", body: [
        <p><b className="text-lbl-ink">Why:</b> it's the only one that meets all three needs, at $168 a month for 12 people with no contract.</p>,
        <p><b className="text-lbl-ink">The risk:</b> support can be slow, so test it before everyone depends on it.</p>,
        <p><b className="text-lbl-ink">Next step:</b> a two-week trial with three people. Decide on the last day.</p>,
      ] },
    ],
    caught: "Tool A advertises $19, but that's per person. For your 12 people, it's $228 a month.",
    next: "You check the sources, then choose.",
  },
};

const ASK = 1, FILES = 2, DRAFT = 5;

function DemoPlay({ id, name, demo }: { id: string; name: string; demo: Demo }) {
  const lines = demo.pieces[0]!.body.length;
  const ready = [DRAFT, DRAFT + lines, DRAFT + lines + 1];
  const caughtAt = DRAFT + lines + 2;
  const last = caughtAt + 1;
  const [phase, setPhase] = useState(0);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase(last); return; }
    const at = (p: number) => p === ASK ? 150 : p < DRAFT ? 900 + (p - FILES) * 550 : p < DRAFT + lines ? 2650 + (p - DRAFT) * 300 : 2650 + lines * 300 + (p - DRAFT - lines + 1) * 450;
    const timers = Array.from({ length: last }, (_, i) => window.setTimeout(() => setPhase(i + 1), at(i + 1)));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [last, lines]);

  return (
    <div id={id} role="region" aria-label={`${name} demo`} className="flex flex-1 flex-col gap-3 text-sm leading-snug text-lbl-ink/85">
      <Part on={phase >= ASK} className="text-lbl-ink"><b className="mr-1.5" style={INK}>{demo.from}:</b>{demo.ask}</Part>

      <Part on={phase >= ASK}>
        <span className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-semibold text-lbl-ink">It checks:</span>
          {demo.files.map((f, i) => {
            const read = phase >= FILES + i;
            return (
              <span key={f} className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors duration-300 ${read ? "border-transparent text-lbl-ink" : "border-gray-200 text-lbl-ink/60"}`} style={read ? { background: "var(--d-tint)" } : undefined}>
                {read ? <Check className="h-3.5 w-3.5" style={INK} aria-hidden="true" /> : <FileText className="h-3.5 w-3.5" aria-hidden="true" />}{f}
              </span>
            );
          })}
        </span>
      </Part>

      <Part on={phase >= DRAFT} className="flex flex-1 flex-col">
        <span className="font-semibold text-lbl-ink">{phase >= caughtAt - 1 ? "Three finished pieces. Click each one." : "Writing three pieces"}</span>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {demo.pieces.map((p, i) => {
            const on = phase >= (ready[i] ?? last);
            return (
              <button key={p.tab} type="button" disabled={!on} aria-pressed={tab === i} onClick={() => setTab(i)}
                className={`flex min-h-10 items-center justify-center rounded-xl border px-1.5 text-center text-[13px] font-semibold leading-tight transition-colors duration-300 ${tab === i ? "border-transparent text-white" : on ? "border-current bg-white hover:bg-[var(--d-tint)]" : "border-gray-200 bg-white !text-lbl-ink/40"}`}
                style={tab === i ? INK_BG : INK}>{p.tab}</button>
            );
          })}
        </div>
        <div className="mt-2 grid flex-1 rounded-2xl px-4 py-3" style={{ background: "var(--d-tint)" }}>
          {demo.pieces.map((p, i) => (
            <div key={p.tab} className={`[grid-area:1/1] min-w-0 space-y-2 transition-opacity duration-300 motion-reduce:transition-none ${tab === i ? "opacity-100" : "invisible opacity-0"}`}>
              <p className="text-[15px] font-bold text-lbl-ink">{p.title}</p>
              {p.body.map((b, n) => <Part key={n} on={i > 0 || phase >= DRAFT + n}>{b}</Part>)}
            </div>
          ))}
        </div>
      </Part>

      <Part on={phase >= caughtAt}>
        <div className="flex gap-2.5 rounded-2xl px-4 py-2.5 text-white" style={INK_BG}><Flag className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span><b>It caught this:</b> {demo.caught}</span></div>
      </Part>

      <Part on={phase >= last} className="flex flex-wrap justify-between gap-x-4 text-xs text-lbl-ink/70">
        <span className="font-semibold text-lbl-ink">{demo.next}</span><span>Sample details</span>
      </Part>
    </div>
  );
}

function VerticalCard({ v, open, wide, pinned, onToggle }: { v: Vertical; open: boolean; wide: boolean; pinned?: number | undefined; onToggle: () => void }) {
  const demo = DEMOS[v.name]!;
  const [run, setRun] = useState(0);
  const id = `demo-${v.name.toLowerCase().replace(/[^a-z]+/g, "-")}`;

  return (
    <div data-name={v.name} style={{ "--d-ink": demo.ink, "--d-tint": demo.tint, ...(pinned ? { alignSelf: "start", minHeight: pinned } : {}) } as CSSProperties}
      className={`group relative bg-white rounded-3xl border-2 p-6 hover:shadow-2xl transition-[border-color,box-shadow,transform,translate] duration-300 flex flex-col min-w-0 ${wide ? "md:col-span-2" : ""} ${open ? "border-[var(--d-ink)]" : "border-gray-200 hover:border-[var(--d-ink)] hover:-translate-y-1"}`}>
      <div className="-mx-6 -mt-6 mb-4 flex items-center gap-4 rounded-t-[22px] bg-[var(--d-tint)] px-6 py-4">
        <div className="p-3 rounded-2xl bg-[var(--d-ink)]">
          <v.icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[var(--d-ink)]">{v.name}</h3>
          <p className="text-sm text-lbl-ink/75">{v.audience}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col mb-5">
        {open ? <DemoPlay key={run} id={id} name={v.name} demo={demo} /> : (
          <>
            <p className="text-lg font-semibold text-lbl-eggplant mb-2">{v.hook}</p>
            <p className="text-lg text-lbl-ink/75 leading-relaxed mb-5">{v.detail}</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {v.tags.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--d-tint)] text-[var(--d-ink)]">{t}</span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex gap-2">
        <Button type="button" aria-expanded={open} aria-controls={open ? id : undefined} onClick={onToggle} className="flex-1 bg-[var(--d-ink)] hover:bg-lbl-ink text-white rounded-full transition-colors">
          {open ? <><ArrowLeft className="h-4 w-4" />Back</> : <><Play className="h-4 w-4 fill-current" />Watch it work</>}
        </Button>
        {open && (
          <Button type="button" variant="outline" onClick={() => setRun(run + 1)} className="flex-1 rounded-full border-lbl-ink/20 text-lbl-ink hover:bg-lbl-paper hover:text-lbl-ink">
            <RotateCcw className="h-4 w-4" />Play again
          </Button>
        )}
      </div>
      {v.link && (
        <a href={v.link.href} className={v.link.button
          ? "mt-3 flex min-h-10 items-center justify-center gap-2 rounded-full border-2 border-[var(--d-ink)] px-5 py-2 text-center text-sm font-semibold leading-snug text-[var(--d-ink)] transition-colors hover:bg-[var(--d-ink)] hover:text-white"
          : "mt-4 text-center font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange"}>
          {v.link.label}{v.link.button && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
        </a>
      )}
    </div>
  );
}

export function VerticalGrid({ verticals }: { verticals: Vertical[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string[]>([]);
  const [rest, setRest] = useState<Record<string, number>>({});

  /* An open box grows. Pinning the closed ones at their resting height keeps the box beside it from stretching. */
  const toggle = (name: string) => {
    if (!open.length && grid.current) {
      setRest(Object.fromEntries(Array.from(grid.current.children, (el) => [(el as HTMLElement).dataset["name"] ?? "", el.getBoundingClientRect().height])));
    }
    setOpen((now) => now.includes(name) ? now.filter((n) => n !== name) : [...now, name]);
  };

  useEffect(() => {
    let width = window.innerWidth;
    const onResize = () => { if (window.innerWidth !== width) { width = window.innerWidth; setRest({}); } };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div ref={grid} className="grid grid-cols-1 md:grid-cols-2 gap-8 [overflow-anchor:none]">
      {/* With an odd number of boxes, the first one runs full width so none is left alone at the bottom. */}
      {verticals.map((v, i) => (
        <VerticalCard key={v.name} v={v} wide={i === 0 && verticals.length % 2 === 1} open={open.includes(v.name)} pinned={open.length && !open.includes(v.name) ? rest[v.name] : undefined} onToggle={() => toggle(v.name)} />
      ))}
    </div>
  );
}
