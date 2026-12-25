import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";

/* The clickable "How a company brain works" map on /company-brain.
   All of the wording is in the lists at the top. */

type Tool = { id: string; label: string; logos: string[]; line: string; eg: string };
type Skill = { id: string; label: string; side: "left" | "right"; cap?: string; line: string; say: string; when: string; get: string; reads: string[]; writes: string[] };
type Info = { id: string; label: string; small: string; line: string; whereLabel: string; where: string };
type Question = { id: string; q: string; steps: { lit: string[]; title: string; text: string }[]; tag: string; list: string[]; ordered?: boolean; source: string };

const TOOLS: Tool[] = [
  { id: "email", label: "Email", logos: ["gmail"], line: "It finds the thread, spots the promise and drafts the reply.", eg: "Gmail or Outlook" },
  { id: "calendar", label: "Calendar", logos: ["google-calendar"], line: "It reads your day and flags what needs prep.", eg: "Google Calendar or Outlook" },
  { id: "meetings", label: "Meetings", logos: ["zoom", "fathom"], line: "It keeps the decisions and promises from your calls.", eg: "Zoom, Fathom or the notetaker you use" },
  { id: "chat", label: "Team chat", logos: ["slack"], line: "It finds the answer that got buried in a channel last month.", eg: "Slack or Microsoft Teams" },
  { id: "customers", label: "Customers", logos: ["hubspot", "airtable"], line: "It knows who your customers are and who talked to them last.", eg: "HubSpot, Airtable or a spreadsheet you already keep" },
  { id: "docs", label: "Documents", logos: ["google-drive", "notion"], line: "It reads the proposals, contracts and how-to documents you already wrote.", eg: "Google Drive, Notion or SharePoint" },
  { id: "projects", label: "Projects", logos: ["asana", "trello"], line: "It sees what is due, who has it and what is stuck.", eg: "Asana or Trello" },
  { id: "more", label: "And more", logos: ["zapier", "plus"], line: "There is no set list. Claude works with hundreds of tools, and we can connect custom ones too.", eg: "Accounting, scheduling or the software your industry runs on" },
];
const ALL_TOOLS = TOOLS.map((t) => t.id);

const SKILLS: Skill[] = [
  { id: "ask", side: "left", cap: "Any question", label: "Just ask", line: "Most questions need no special skill. It checks the brain first and names the file it used.", say: "How do we set up a new vendor?", when: "Any time, from anyone", get: "An answer with its source, or a draft", reads: [...ALL_TOOLS, "company", "teams", "you"], writes: ["answer", "draft"] },
  { id: "brief", side: "left", cap: "Every morning", label: "Daily Brief", line: "The one thing that matters today, your schedule and what is slipping.", say: "Give me my brief.", when: "Every morning, or when you ask", get: "A short brief, with drafts if you say yes", reads: ["calendar", "email", "meetings", "you"], writes: ["answer", "page", "draft", "memory"] },
  { id: "update", side: "left", cap: "When you say so", label: "Update Context", line: "Teach it something new: a client, a change or a decision.", say: "Update my context.", when: "At the end of a work session", get: "A brain that remembers it next time", reads: ["you"], writes: ["memory"] },
  { id: "meeting-sync", side: "right", cap: "In the background", label: "Meeting Sync", line: "Pulls the decisions and promises out of your meeting notes.", say: "Sync my meetings.", when: "On a schedule you choose", get: "Action items, saved for you", reads: ["meetings"], writes: ["memory"] },
  { id: "email-sync", side: "right", label: "Email Sync", line: "Picks up commitments and open threads from your inbox.", say: "Sync my email.", when: "On a schedule you choose", get: "Open threads, saved for you", reads: ["email"], writes: ["memory"] },
  { id: "calendar-sync", side: "right", label: "Calendar Sync", line: "Knows what is coming up and what needs prep.", say: "Sync my calendar.", when: "On a schedule you choose", get: "Prep reminders, saved for you", reads: ["calendar"], writes: ["memory"] },
];

const LAYERS: Info[] = [
  { id: "rules", label: "Your rules", small: "", line: "They wrap around everything: how you sound, where to look first and when to bring in a person.", whereLabel: "Where they come from", where: "Your leaders write them with us." },
  { id: "company", label: "Company", small: "true for everyone", line: "What is true for everyone: how you do things, pricing guidelines, who to ask and past decisions.", whereLabel: "Who it is for", where: "The whole team. When a process changes, you change it once." },
  { id: "teams", label: "Teams", small: "what each one knows", line: "What each team knows: who is on it, what they are working on and how they like to run things.", whereLabel: "Who it is for", where: "Each team, which keeps its own page current." },
  { id: "you", label: "You", small: "your work", line: "Your role, your projects, your notes and your drafts. It is how the brain knows what matters to you today.", whereLabel: "Who it is for", where: "You. We agree on who can see what before we connect anything." },
];

const OUTS: Info[] = [
  { id: "memory", label: "What it learned", small: "goes back into the brain", line: "It saves what it learned today, so tomorrow starts where you left off.", whereLabel: "Where it lands", where: "Back in the brain" },
  { id: "answer", label: "Answers", small: "that name the source", line: "Every answer says which file it came from. If the brain does not have it, it tells you.", whereLabel: "Where it lands", where: "In the chat, right where you asked" },
  { id: "draft", label: "Drafts", small: "that wait for your yes", line: "Emails, proposals and notes in your voice. A person reads them and sends them.", whereLabel: "Where it lands", where: "With your drafts" },
  { id: "page", label: "Pages", small: "in your brand", line: "Briefs, reports and plans that look like your company made them.", whereLabel: "Where it lands", where: "Saved as a page you can open, print or share" },
];

const QUESTIONS: Question[] = [
  {
    id: "vendor", q: "Pat is out. How do we set up a new vendor?", tag: "Sample answer", ordered: true,
    steps: [
      { lit: ["rules"], title: "It checks your rules.", text: "They tell it where to look first." },
      { lit: ["company"], title: "It finds Pat's steps.", text: "Pat wrote them down once. Now they belong to the whole company." },
      { lit: ["docs"], title: "It finds the form.", text: "The current version is in your shared drive." },
      { lit: ["ask", "answer"], title: "It answers and names the source.", text: "Nobody has to text Pat." },
    ],
    list: ["Send the vendor form and ask for a W‑9.", "Get their insurance certificate.", "Add them in accounting under Vendors."],
    source: "Source: New vendor setup, last updated by Pat",
  },
  {
    id: "brief-q", q: "Give me my brief.", tag: "Sample brief",
    steps: [
      { lit: ["you", "rules"], title: "It knows who is asking.", text: "Your role and your priorities come first." },
      { lit: ["brief"], title: "It picks the right skill.", text: "The Daily Brief was built for this question." },
      { lit: ["calendar", "email", "meetings"], title: "It reads your day.", text: "Your meetings, the email that matters and what you promised on recent calls." },
      { lit: ["answer", "page", "memory"], title: "It hands you the brief and stops.", text: "What happens next is up to you." },
    ],
    list: ["First: send the revised quote to Alder Street Dental.", "1:00 call with Northside Supply. The contract is attached.", "Slipping: the insurance form is due Thursday."],
    source: "Source: your calendar, inbox and meeting notes",
  },
  {
    id: "promise", q: "What did I promise yesterday?", tag: "Sample answer",
    steps: [
      { lit: ["meetings", "meeting-sync"], title: "The work is already done.", text: "Meeting Sync read the notes last night, before you thought to ask." },
      { lit: ["memory", "you"], title: "It saved the promises.", text: "They sit with your projects." },
      { lit: ["ask"], title: "You ask, and it looks there first.", text: "It does not have to dig through the whole call again." },
      { lit: ["answer"], title: "It answers with the source.", text: "You get the list and the meeting it came from." },
    ],
    list: ["You promised a revised quote by Friday.", "You promised an introduction to your bookkeeper.", "They promised photos of the space."],
    source: "Source: Alder Street Dental call, meeting notes",
  },
];

/* ---------- where everything sits ---------- */
type Pt = [number, number];
type Box = { x: number; y: number; w: number; h: number };
type Layout = {
  key: string; w: number; h: number; top: number; tools: Record<string, Box>; skills: Record<string, Box>; outs: Record<string, Box>;
  hub: { x: number; y: number; r: [number, number, number, number]; arc: number } | null;
  caps: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" }[];
  wires: { id: string; d: string; back?: boolean }[];
};

const n1 = (v: number) => Math.round(v * 10) / 10;
const curve = (a: Pt, b: Pt, c: Pt, d: Pt) => `M${n1(a[0])},${n1(a[1])} C${n1(b[0])},${n1(b[1])} ${n1(c[0])},${n1(c[1])} ${n1(d[0])},${n1(d[1])}`;

const WIDE: Layout = (() => {
  const cx = 450, cy = 346, R = 164;
  const ring = (x: number, y: number, r = R): Pt => { const a = Math.atan2(y - cy, x - cx); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const tools: Record<string, Box> = {}, skills: Record<string, Box> = {}, outs: Record<string, Box> = {};
  const wires: Layout["wires"] = [], caps: Layout["caps"] = [{ x: 450, y: 16, text: "Your tools feed it", anchor: "middle" }, { x: 450, y: 664, text: "What you get back", anchor: "middle" }];
  TOOLS.forEach((t, i) => {
    const b = { x: 7 + i * 112, y: 28, w: 102, h: 78 }, mx = b.x + b.w / 2, aim: Pt = [cx + (mx - cx) * 0.5, cy - R];
    tools[t.id] = b;
    wires.push({ id: t.id, d: curve([mx, b.y + b.h], [mx, b.y + b.h + 40], ring(aim[0], aim[1], R + 44), ring(aim[0], aim[1], R + 5)) });
  });
  let ly = 232, ry = 288;
  SKILLS.forEach((s) => {
    const left = s.side === "left", y = left ? ly + 20 : ry;
    const b = { x: left ? 7 : 679, y, w: 214, h: 42 };
    skills[s.id] = b;
    if (s.cap) caps.push({ x: b.x + 4, y: y - 9, text: s.cap });
    if (left) ly += 78; else ry += 52;
    const a: Pt = [left ? b.x + b.w : b.x, y + b.h / 2];
    wires.push({ id: s.id, d: curve(a, [a[0] + (left ? 26 : -26), a[1]], ring(a[0], a[1], R + 26), ring(a[0], a[1], R + 5)) });
  });
  OUTS.forEach((o, i) => {
    const b = { x: 7 + i * 227, y: 574, w: 205, h: 68 }, mx = b.x + b.w / 2, aim: Pt = [cx + (mx - cx) * 0.5, cy + R], back = o.id === "memory";
    outs[o.id] = b;
    const hub = ring(aim[0], aim[1], R + (back ? 5 : 1)), k = ring(aim[0], aim[1], R + 44), end: Pt = [mx, b.y - (back ? 0 : 4)], kk: Pt = [mx, b.y - 40];
    wires.push({ id: o.id, back, d: back ? curve(end, kk, k, hub) : curve(hub, k, kk, end) });
  });
  return { key: "w", w: 900, h: 674, top: 0, tools, skills, outs, hub: { x: cx, y: cy, r: [R, 142, 98, 54], arc: 13 }, caps, wires };
})();

// On a phone the map is two stacked drawings: tools and brain, then skills and results.
const PHONE_TOP: Layout = (() => {
  const cx = 180, cy = 310, R = 120;
  const ring = (x: number, y: number, r = R): Pt => { const a = Math.atan2(y - cy, x - cx); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const tools: Record<string, Box> = {}, wires: Layout["wires"] = [];
  TOOLS.forEach((t, i) => {
    const b = { x: 2 + (i % 4) * 91, y: i < 4 ? 24 : 94, w: 83, h: 62 }, mx = b.x + b.w / 2, aim: Pt = [cx + (mx - cx) * (i < 4 ? 0.62 : 0.5), cy - R];
    tools[t.id] = b;
    wires.push({ id: t.id, d: curve([mx, b.y + b.h], [mx, 172], ring(aim[0], aim[1], R + 20), ring(aim[0], aim[1], R + 5)) });
  });
  return { key: "pt", w: 360, h: 434, top: 0, tools, skills: {}, outs: {}, hub: { x: cx, y: cy, r: [R, 101, 71, 40], arc: 12 }, caps: [{ x: 180, y: 15, text: "Your tools feed it", anchor: "middle" }], wires };
})();

const PHONE_BOTTOM: Layout = (() => {
  const skills: Record<string, Box> = {}, outs: Record<string, Box> = {}, wires: Layout["wires"] = [];
  const row = { left: 0, right: 0 };
  SKILLS.forEach((s) => {
    const left = s.side === "left", y = 44 + row[s.side]++ * 50;
    skills[s.id] = { x: left ? 2 : 192, y, w: 166, h: 44 };
    const a: Pt = [left ? 168 : 192, y + 22];
    wires.push({ id: s.id, d: `M${a[0]},${a[1]} Q180,${a[1]} 180,${a[1] - 12} L180,2` });
  });
  OUTS.forEach((o, i) => {
    const b = { x: i % 2 ? 192 : 2, y: i < 2 ? 220 : 304, w: 166, h: 64 }, mx = b.x + b.w / 2, y0 = b.y - 14, back = o.id === "memory", dx = mx < 180 ? -10 : 10;
    outs[o.id] = b;
    wires.push({ id: o.id, back, d: back
      ? `M${mx},${b.y} Q${mx},${y0} ${mx - dx},${y0} L${180 + dx},${y0} Q180,${y0} 180,${y0 - 10} L180,2`
      : `M180,4 L180,${y0 - 10} Q180,${y0} ${180 + dx},${y0} L${mx - dx},${y0} Q${mx},${y0} ${mx},${b.y - 3}` });
  });
  return { key: "pb", w: 360, h: 396, top: 0, tools: {}, skills, outs, hub: null, wires,
    caps: [{ x: 6, y: 32, text: "When you ask" }, { x: 354, y: 32, text: "In the background", anchor: "end" }, { x: 180, y: 388, text: "What you get back", anchor: "middle" }] };
})();

/* ---------- what lights up ---------- */
const skillById = new Map(SKILLS.map((s) => [s.id, s]));
const litFor = (id: string): string[] => {
  const s = skillById.get(id);
  if (s) return [id, "rules", ...s.reads, ...s.writes, ...(s.writes.includes("memory") ? ["you"] : [])];
  if (id === "rules") return [id, ...SKILLS.map((x) => x.id)];
  const users = SKILLS.filter((x) => x.reads.includes(id) || x.writes.includes(id)).map((x) => x.id);
  return [id, "rules", ...users, ...(id === "memory" ? ["you"] : [])];
};

const CSS = `
.cbm{--night:#2a1748;--orange:#fc8817;--lilac:#c4b1d9}
.cbm-grid{display:grid;align-items:start}
.cbm-svg{display:block;width:100%;height:auto;overflow:visible;font-family:Inter,system-ui,sans-serif}
.cbm-wide{display:none}
@media(min-width:768px){.cbm-wide{display:block}.cbm-phone{display:none}}
.cbm-n{cursor:pointer;outline:none;transition:opacity .25s}
.cbm-n .face{transition:stroke .2s,fill .2s,stroke-width .2s}
.cbm-n:hover .face{stroke:var(--orange);stroke-width:2.5}
.cbm-n:focus-visible .face{stroke:#fff;stroke-width:3.5}
.cbm-tool .face{fill:#fff;stroke:transparent;stroke-width:2.5}
.cbm-tool text{fill:var(--night);font-weight:600;text-anchor:middle}
.cbm-skill .face{fill:#38205c;stroke:#9d82b8;stroke-width:1.5}
.cbm-skill text{fill:#fff;font-weight:600}
.cbm-out .face{fill:#38205c;stroke:#9d82b8;stroke-width:1.5}
.cbm-out.back .face{stroke-dasharray:5 5}
.cbm-out .t{fill:#fff;font-weight:700}.cbm-out .s{fill:#d9cce6}
.cbm-cap{fill:#ffc485;font-weight:600}
.cbm-ring .t{fill:#fff;font-weight:700}.cbm-ring .s{fill:#f1e8f7}
.cbm-ring text{text-anchor:middle;pointer-events:none}
.cbm-ring.you .t,.cbm-ring.you .s{fill:var(--night)}
.cbm-w{fill:none;stroke:#8d70ad;stroke-width:1.5;transition:stroke .25s,opacity .25s}
.cbm-dot{fill:#ffc485;transition:opacity .25s}
.cbm-ripple{fill:none;stroke:#ffc485;stroke-width:2;transform-box:fill-box;transform-origin:center;animation:cbm-ripple 3.6s ease-out infinite;pointer-events:none}
@keyframes cbm-ripple{from{transform:scale(1);opacity:.7}to{transform:scale(1.14);opacity:0}}
.cbm-busy .cbm-n:not(.on){opacity:.32}
.cbm-busy .cbm-tool:not(.on){opacity:1}
.cbm-busy .cbm-tool:not(.on) .face{fill:#4b3368}
.cbm-busy .cbm-tool:not(.on) image,.cbm-busy .cbm-tool:not(.on) .mark{opacity:.35}
.cbm-busy .cbm-tool:not(.on) text{fill:#b7a3cc}
.cbm-busy .cbm-w:not(.on){opacity:.16}
.cbm-busy .cbm-dot:not(.on){opacity:0}
.cbm-w.on{stroke:var(--orange);stroke-width:2.6;stroke-dasharray:8 6;animation:cbm-flow .9s linear infinite}
@keyframes cbm-flow{to{stroke-dashoffset:-28}}
.cbm-dot.on{fill:#fff}
.cbm-n.now .face{stroke:var(--orange);stroke-width:4}
.cbm-n.now{animation:cbm-pop .45s ease-out}
.cbm-n{transform-box:fill-box;transform-origin:center}
@keyframes cbm-pop{0%{transform:scale(1)}45%{transform:scale(1.05)}100%{transform:scale(1)}}
.cbm-pre .cbm-n,.cbm-pre .cbm-w,.cbm-pre .cbm-dot,.cbm-pre .cbm-cap{opacity:0}
.cbm-enter .cbm-n{animation:cbm-rise .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0s)}
.cbm-enter .cbm-w,.cbm-enter .cbm-cap{animation:cbm-fade .7s ease-out .8s both}
.cbm-enter .cbm-dot{opacity:0}
@keyframes cbm-rise{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}
@keyframes cbm-fade{from{opacity:0}to{opacity:1}}
/* The details never move the page. Small screens: pinned at the top, at one fixed height, with the map right under it. */
.cbm-panel{position:sticky;top:72px;z-index:5;height:260px;overflow-y:auto;margin-bottom:20px;background:#3b2160;border-left:5px solid var(--orange);border-radius:16px;padding:12px 14px 12px 16px;color:#fff;box-shadow:0 0 0 8px var(--night),0 18px 22px -6px rgba(20,8,40,.7);font-size:15px;line-height:1.4}
.cbm-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}
.cbm-k{color:#ffc485;font-weight:600;font-size:14.5px;line-height:1.3}
.cbm-h{font-weight:700;font-size:17.5px;line-height:1.3}
.cbm-p{color:rgba(255,255,255,.9)}
.cbm-side{display:none}
.cbm-qs{display:grid;gap:6px;margin-top:8px}
.cbm-facts{margin-top:6px;display:grid;gap:3px;font-size:14.5px;line-height:1.35}.cbm-facts .cbm-when{display:none}
.cbm-facts dt,.cbm-facts dd{display:inline}
.cbm-facts dt{color:#ffc485;font-weight:700;margin-right:6px}
.cbm-steps{display:flex;gap:8px;margin:0 0 10px}
.cbm-steps span{height:6px;flex:1;border-radius:99px;background:#5a3f80;transition:background .25s}
.cbm-steps span.done{background:var(--orange)}
.cbm-list{padding-left:20px;margin-top:4px;line-height:1.35}
.cbm-src{color:rgba(255,255,255,.78);font-size:13.5px;margin-top:6px}
.cbm-tag{display:none}
@media(min-width:768px) and (max-width:959px){.cbm-panel{height:206px;padding:16px 20px}.cbm-qs{grid-template-columns:repeat(3,1fr);margin-top:14px}}
/* From a small laptop window up: the map and the details side by side, both on one screen. */
@media(min-width:960px){
.cbm-grid{grid-template-columns:minmax(0,1fr) 270px;gap:20px}
.cbm-wide{max-height:max(540px,calc(100svh - 96px))}
.cbm-panel{order:2;top:80px;height:auto;min-height:400px;max-height:calc(100svh - 92px);margin:0;padding:20px;border-radius:18px;box-shadow:none}
.cbm-h{font-size:22px}.cbm-side{display:block}
.cbm-qs{gap:12px;margin-top:18px}
.cbm-facts{gap:12px;margin-top:16px;padding-top:16px;border-top:1px solid #5a3f80;font-size:inherit}.cbm-facts .cbm-when{display:block}
.cbm-facts dt,.cbm-facts dd{display:block}
.cbm-ans{margin-top:16px;border-radius:12px;padding:14px;background:var(--night)}
.cbm-tag{display:inline-block;font-size:14px;font-weight:700;border-radius:99px;padding:2px 12px;margin-bottom:6px;background:#ffc485;color:var(--night)}
}
@media(min-width:960px) and (max-width:1239px){.cbm-wide .cbm-tool text{font-size:17px}.cbm-wide .cbm-skill text{font-size:18.5px}.cbm-wide .cbm-out .t{font-size:18px}.cbm-wide .cbm-out .s{font-size:15px}.cbm-wide .cbm-cap{font-size:16px}.cbm-wide .cbm-ring:not(.you) .s{display:none}.cbm-wide .cbm-ring .t{font-size:18px}.cbm-wide .cbm-ring.you .t{font-size:22px}}
@media(min-width:1240px){.cbm-grid{grid-template-columns:minmax(0,1fr) 340px;gap:32px}.cbm-panel{padding:24px;font-size:16px;min-height:430px}.cbm-h{font-size:24px}.cbm-k{font-size:16px}}
.cbm-swap{animation:cbm-swap .35s ease-out}
@keyframes cbm-swap{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.cbm-q{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:5px 12px;border-radius:12px;border:1.5px solid #74548f;text-align:left;font-weight:600;font-size:15px;line-height:1.3;transition:background .2s,border-color .2s}
.cbm-q::before{content:"";flex:none;border-left:11px solid var(--orange);border-block:7px solid transparent}
.cbm-q:hover{background:#4d2f78;border-color:var(--orange)}
.cbm-btn{flex:none;min-height:40px;padding:5px 16px;border-radius:999px;border:1.5px solid #9d82b8;font-weight:600;font-size:15px}
.cbm-btn:hover{background:#4d2f78}
.cbm-q:focus-visible,.cbm-btn:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.cbm *{animation:none!important;transition:none!important}.cbm-dot,.cbm-ripple{display:none}}
`;

const Logo = ({ name, x, y, size }: { name: string; x: number; y: number; size: number }) => {
  const s = size / 24;
  if (name === "fathom") return (
    <g className="mark" transform={`translate(${x},${y}) scale(${s})`} stroke="#6d5efc" strokeWidth={2.4} strokeLinecap="round" fill="none"><path d="M5 10v4M9 6.5v11M13 8.5v7M17 11v2" /></g>
  );
  if (name === "plus") return (
    <g className="mark" transform={`translate(${x},${y}) scale(${s})`} stroke="#b75a06" strokeWidth={3} strokeLinecap="round"><path d="M12 4v16M4 12h16" /></g>
  );
  return <image href={`/logos/${name}.svg`} x={x} y={y} width={size} height={size} />;
};

type DrawProps = { layout: Layout; className: string; on: Set<string>; now: Set<string>; busy: boolean; onPick: (id: string) => void };

function Drawing({ layout: L, className, on, now, busy, onPick }: DrawProps) {
  const phone = L.key !== "w", fs = phone ? 14.5 : 15, small = phone ? 12.5 : 13;
  const node = (id: string, label: string, extra: string, delay: number) => ({
    role: "button", tabIndex: 0, "aria-label": label, "aria-pressed": busy && now.has(id),
    className: `cbm-n ${extra}${on.has(id) ? " on" : ""}${now.has(id) ? " now" : ""}`,
    style: { "--d": `${delay}s` } as CSSProperties,
    onClick: () => onPick(id),
    onKeyDown: (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(id); } },
  });
  const h = L.hub, arrow = `cbm-arrow-${L.key}`;
  return (
    <svg viewBox={`0 0 ${L.w} ${L.h}`} className={`cbm-svg ${className}`} role="group" aria-label="Map of a company brain">
      <defs>
        <linearGradient id={`cbm-core-${L.key}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58abb" /><stop offset="1" stopColor="#fc8817" /></linearGradient>
        <marker id={arrow} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#c4b1d9" /></marker>
        <marker id={`${arrow}-on`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="10" markerHeight="10" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#fc8817" /></marker>
      </defs>
      {L.wires.map((w) => <path key={w.id} d={w.d} className={`cbm-w${on.has(w.id) ? " on" : ""}`} markerEnd={`url(#${arrow}${on.has(w.id) ? "-on" : ""})`} />)}
      {L.wires.map((w, i) => (
        <circle key={w.id} r={on.has(w.id) ? 4 : 3} className={`cbm-dot${on.has(w.id) ? " on" : ""}`} aria-hidden="true">
          <animateMotion path={w.d} dur="3.4s" begin={`${-((i * 1.3) % 3.4).toFixed(2)}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {L.caps.map((c) => <text key={c.text} x={c.x} y={c.y} textAnchor={c.anchor ?? "start"} fontSize={small + 0.5} className="cbm-cap">{c.text}</text>)}

      {TOOLS.map((t, i) => {
        const b = L.tools[t.id];
        if (!b) return null;
        const size = phone ? 20 : 25, gap = 8, total = t.logos.length * size + (t.logos.length - 1) * gap;
        return (
          <g key={t.id} {...node(t.id, t.label, "cbm-tool", i * 0.05)}>
            <rect className="face" x={b.x} y={b.y} width={b.w} height={b.h} rx={13} />
            {t.logos.map((l, k) => <Logo key={l} name={l} size={size} x={b.x + b.w / 2 - total / 2 + k * (size + gap)} y={b.y + (phone ? 12 : 15)} />)}
            <text x={b.x + b.w / 2} y={b.y + b.h - (phone ? 13 : 16)} fontSize={phone ? 13.5 : 14.5}>{t.label}</text>
          </g>
        );
      })}

      {h && LAYERS.map((l, i) => {
        const r = h.r[i] ?? 0, fill = ["#1d0f33", "#4f2d6b", "#74548f", `url(#cbm-core-${L.key})`][i], stroke = ["#fc8817", "#9d82b8", "#c4b1d9", "#ffe1c2"][i];
        const ty = i < 3 ? h.y - r + 21 : h.y + (phone ? 7 : 1);
        return (
          <g key={l.id} {...node(l.id, l.label, `cbm-ring ${l.id}`, 0.4 + i * 0.1)}>
            {l.id === "rules" && <circle className="cbm-ripple" cx={h.x} cy={h.y} r={r} aria-hidden="true" />}
            <circle className="face" cx={h.x} cy={h.y} r={r} fill={fill} stroke={stroke} strokeWidth={1.8} />
            {i === 0 ? (
              <>
                <path id={`cbm-at-${L.key}`} fill="none" d={`M${h.x - (r - 15.5)},${h.y} A${r - 15.5},${r - 15.5} 0 0,1 ${h.x + r - 15.5},${h.y}`} />
                <path id={`cbm-ab-${L.key}`} fill="none" d={`M${h.x - (r - 6.5)},${h.y} A${r - 6.5},${r - 6.5} 0 0,0 ${h.x + r - 6.5},${h.y}`} />
                <text fontSize={h.arc} fontWeight={600} fill="#ffe1c2"><textPath href={`#cbm-at-${L.key}`} startOffset="50%">your rules, your voice, where to look</textPath></text>
                <text fontSize={h.arc} fontWeight={600} fill="#ffe1c2"><textPath href={`#cbm-ab-${L.key}`} startOffset="50%">it drafts, people decide</textPath></text>
              </>
            ) : (
              <>
                <text className="t" x={h.x} y={ty} fontSize={i === 3 ? 21 : 16}>{l.label}</text>
                {!phone && <text className="s" x={h.x} y={ty + (i === 3 ? 18 : 15)} fontSize={small}>{l.small}</text>}
              </>
            )}
          </g>
        );
      })}

      {SKILLS.map((s, i) => {
        const b = L.skills[s.id];
        if (!b) return null;
        return (
          <g key={s.id} {...node(s.id, s.label, "cbm-skill", 0.7 + i * 0.06)}>
            <rect className="face" x={b.x} y={b.y} width={b.w} height={b.h} rx={b.h / 2} />
            <text x={b.x + 18} y={b.y + b.h / 2 + 5} fontSize={fs + 0.5}>{s.label}</text>
          </g>
        );
      })}

      {OUTS.map((o, i) => {
        const b = L.outs[o.id];
        if (!b) return null;
        return (
          <g key={o.id} {...node(o.id, `${o.label} ${o.small}`, `cbm-out${o.id === "memory" ? " back" : ""}`, 1 + i * 0.06)}>
            <rect className="face" x={b.x} y={b.y} width={b.w} height={b.h} rx={13} />
            <text className="t" x={b.x + 14} y={b.y + 29} fontSize={fs + 0.5}>{o.label}</text>
            <text className="s" x={b.x + 14} y={b.y + 49} fontSize={small}>{o.small}</text>
          </g>
        );
      })}
    </svg>
  );
}

const Fact = ({ label, className, children }: { label: string; className?: string; children: ReactNode }) => (
  <div className={className}><dt>{label}</dt><dd>{children}</dd></div>
);

export default function CompanyBrainMap() {
  const [picked, setPicked] = useState<string | null>(null);
  const [run, setRun] = useState<{ q: Question; i: number; playing: boolean } | null>(null);
  const [stage, setStage] = useState<"" | "cbm-pre" | "cbm-enter">("");
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // The pieces rise into place the first time the map scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    setStage("cbm-pre");
    let timer = 0;
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      setStage("cbm-enter");
      timer = window.setTimeout(() => setStage(""), 2000);
    }, { rootMargin: "0px 0px -18% 0px" });
    seen.observe(el);
    return () => { seen.disconnect(); window.clearTimeout(timer); };
  }, []);

  // A question moves itself along, one step at a time.
  useEffect(() => {
    if (!run?.playing) return;
    const t = window.setTimeout(() => setRun((r) => (r ? { ...r, i: r.i + 1, playing: r.i + 1 < r.q.steps.length - 1 } : r)), 2800);
    return () => window.clearTimeout(t);
  }, [run]);

  // A click never moves the page. Only the details box itself goes back to its own top.
  useEffect(() => { if (panel.current) panel.current.scrollTop = 0; }, [run, picked]);

  const [on, now] = useMemo<[Set<string>, Set<string>]>(() => {
    if (run) return [new Set(run.q.steps.slice(0, run.i + 1).flatMap((s) => s.lit)), new Set(run.q.steps[run.i]?.lit ?? [])];
    return picked ? [new Set(litFor(picked)), new Set([picked])] : [new Set(), new Set()];
  }, [run, picked]);

  const clear = () => { setRun(null); setPicked(null); };
  const pick = (id: string) => { setRun(null); setStage(""); setPicked((p) => (p === id ? null : id)); };
  const ask = (q: Question) => {
    setPicked(null); setStage("");
    setRun({ q, i: 0, playing: !window.matchMedia("(prefers-reduced-motion: reduce)").matches });
  };
  const draw = { on, now, busy: !!(run || picked), onPick: pick };

  const tool = TOOLS.find((t) => t.id === picked), skill = SKILLS.find((s) => s.id === picked);
  const layer = LAYERS.find((l) => l.id === picked), out = OUTS.find((o) => o.id === picked), info = layer ?? out;
  const step = run?.q.steps[run.i], last = !!run && run.i === run.q.steps.length - 1;
  const List = run?.q.ordered ? "ol" : "ul";
  const back = <button type="button" className="cbm-btn" aria-label="Back to the questions" onClick={clear}>Back</button>;

  return (
    <section id="how-it-works" className="cbm scroll-mt-16 text-white py-14 md:py-16 px-4 sm:px-6" style={{ background: "#2a1748" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-3">
            How a company brain{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(96deg,#ff7db8 0%,#fc8817 100%)" }}>actually works</span>
          </h2>
          <p className="text-lg text-white/85 max-w-2xl mx-auto">
            Your tools feed it. What your company, your teams and each person know sits in the middle, inside your rules. Click anything to see what it does.
          </p>
        </div>

        <div ref={root} className={`cbm-grid ${stage}${draw.busy ? " cbm-busy" : ""}`}>
          <div ref={panel} className="cbm-panel" aria-live="polite">
            <div key={run ? `${run.q.id}-${run.i}` : picked ?? "rest"} className="cbm-swap">
              {!run && !picked && (
                <>
                  <h3 className="cbm-h">Ask it something</h3>
                  <p className="cbm-p cbm-side mt-2">Pick a question and watch it move through the brain, or click any piece of the map.</p>
                  <div className="cbm-qs">
                    {QUESTIONS.map((q) => <button key={q.id} type="button" className="cbm-q" onClick={() => ask(q)}>{q.q}</button>)}
                  </div>
                </>
              )}

              {run && step && (
                <>
                  <div className="cbm-bar"><p className="cbm-k">{run.q.q}</p>{back}</div>
                  <div className="cbm-steps" aria-hidden="true">
                    {run.q.steps.map((s, i) => <span key={s.title} className={i <= run.i ? "done" : ""} />)}
                  </div>
                  <h3 className="cbm-h">{step.title}</h3>
                  <p className={`cbm-p mt-1${last ? " cbm-side" : ""}`}>{step.text}</p>
                  {last ? (
                    <div className="cbm-ans">
                      <span className="cbm-tag">{run.q.tag}</span>
                      <List className={`cbm-list ${run.q.ordered ? "list-decimal" : "list-disc"}`}>
                        {run.q.list.map((x) => <li key={x}>{x}</li>)}
                      </List>
                      <p className="cbm-src">{run.q.source}</p>
                    </div>
                  ) : (
                    <div className="flex gap-2 mt-3">
                      <button type="button" className="cbm-btn" onClick={() => setRun({ ...run, playing: !run.playing })}>{run.playing ? "Pause" : "Play"}</button>
                      <button type="button" className="cbm-btn" onClick={() => setRun({ ...run, i: run.i + 1, playing: false })}>Next</button>
                    </div>
                  )}
                </>
              )}

              {picked && (
                <>
                  <div className="cbm-bar">
                    <p className="cbm-k">{tool ? "Something it reads" : skill ? "Something it does" : layer ? "A layer of the brain" : "What you get back"}</p>
                    {back}
                  </div>
                  <h3 className="cbm-h">{(tool ?? skill ?? info)?.label}</h3>
                  <p className="cbm-p mt-1">{(tool ?? skill ?? info)?.line}</p>
                  <dl className="cbm-facts">
                    {tool && <Fact label="For example">{tool.eg}</Fact>}
                    {skill && <><Fact label="You say">&ldquo;{skill.say}&rdquo;</Fact><Fact label="When it runs" className="cbm-when">{skill.when}</Fact><Fact label="What you get">{skill.get}</Fact></>}
                    {info && <Fact label={info.whereLabel}>{info.where}</Fact>}
                  </dl>
                </>
              )}
            </div>
          </div>

          <Drawing layout={WIDE} className="cbm-wide" {...draw} />
          <Drawing layout={PHONE_TOP} className="cbm-phone" {...draw} />
          <Drawing layout={PHONE_BOTTOM} className="cbm-phone" {...draw} />
        </div>

        <p className="text-base text-white/75 text-center max-w-3xl mx-auto mt-10">
          These are some of the most familiar tools. There is no set list, so ask us about yours. The names and answers here are samples.
        </p>
      </div>
    </section>
  );
}
