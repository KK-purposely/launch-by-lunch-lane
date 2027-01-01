import React from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
  MessageSquare,
  FileText,
  Users,
  Mic2,
  Workflow,
  FolderOpen,
  Calendar,
  Link2,
  ShieldCheck,
  Home,
  Brain,
  AlertCircle,
  ListChecks,
  RefreshCw,
  Receipt,
  Check,
  Plus,
} from "lucide-react";
import Footer from "@/components/Footer";
import CompanyBrainMap from "@/components/visuals/CompanyBrainMap";
import { trackEvent } from "@/lib/analytics";

const WARM = "linear-gradient(96deg, #ec4795 0%, #fc8817 100%)";
const PURPLE = "linear-gradient(135deg, #6b3a82 0%, #ec4795 100%)";
const scrollToMap = () =>
  document
    .getElementById("how-it-works")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const Gradient = ({ children }: { children: React.ReactNode }) => (
  <span
    className="bg-clip-text text-transparent"
    style={{ backgroundImage: WARM }}
  >
    {children}
  </span>
);

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <div
    className="text-xs font-bold uppercase tracking-[0.2em] mb-3 bg-clip-text text-transparent inline-block"
    style={{ backgroundImage: WARM }}
  >
    {children}
  </div>
);

import { BrainOrb as HeroOrb } from "@/components/visuals/BrainOrb";

/* -------- Popover example card -------- */
type Example = {
  icon: React.ElementType;
  name: string;
  title: string;
  ask: string;
  response: string;
};

const ExampleCard = ({ ex }: { ex: Example }) => {
  const Icon = ex.icon;
  return (
    <div className="group relative z-10 hover:z-30">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col transition-shadow group-hover:shadow-lg">
        {/* Default face */}
        <div className="p-6">
          <span className="inline-flex w-10 h-10 rounded-xl items-center justify-center bg-lbl-magenta/10 text-lbl-magenta mb-4">
            <Icon className="w-5 h-5" />
          </span>
          <h3 className="text-xl font-extrabold text-lbl-ink leading-snug mb-2">{ex.name}</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">{ex.title}</p>
          <div className="flex items-center gap-1.5 text-lbl-magenta text-sm font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            Hover to see an example
          </div>
        </div>

        {/* Hover popover panel */}
        <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 absolute top-0 left-0 w-full bg-white rounded-2xl border border-gray-200 shadow-xl p-5 flex flex-col">
          <div className="h-1.5 -mx-5 -mt-5 mb-4 rounded-t-2xl" style={{ background: WARM }} />
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex w-8 h-8 rounded-lg items-center justify-center bg-lbl-magenta/10 text-lbl-magenta shrink-0">
              <Icon className="w-4 h-4" />
            </span>
            <h3 className="text-base font-extrabold text-lbl-ink leading-snug">{ex.name}</h3>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-lbl-magenta mb-1">You ask</div>
          <div className="bg-lbl-paper rounded-lg p-2.5 text-xs text-lbl-ink mb-3 leading-relaxed">{ex.ask}</div>
          <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-lbl-magenta mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> AI response
          </div>
          <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
            {ex.response}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================= PAGE ============================= */
export default function CompanyBrain() {
  const sound = [
    "Information lives in emails, docs, Slack, and people's heads.",
    "Work gets duplicated, dropped, or delayed.",
    "No one has a clear, real-time view of what's happening.",
    "New hires take months to get up to speed.",
  ];


  const hub = [
    { title: "Who you are", body: "Identity, story, and what sets you apart.", icon: Home, bg: PURPLE },
    { title: "Your team", body: "Who's who and who owns what.", icon: Users, bg: WARM },
    { title: "Your voice & tone", body: "So it sounds just like you.", icon: Mic2, bg: PURPLE },
    { title: "How you operate", body: "Your process and how work moves.", icon: Workflow, bg: WARM },
    { title: "Where to look", body: "Your key docs, drives, and systems.", icon: FolderOpen, bg: PURPLE },
    { title: "Your cadence", body: "The rhythms of your week, e.g. no meetings on Fridays.", icon: Calendar, bg: WARM },
    { title: "Live tool access", body: "Connected to the tools you use.", icon: Link2, bg: PURPLE },
    { title: "Brand & guidelines", body: "Your standards, always on-brand.", icon: ShieldCheck, bg: WARM },
  ];

  const connectors = [
    { name: "Gmail", src: "/logos/gmail.svg" },
    { name: "Google Calendar", src: "/logos/google-calendar.svg" },
    { name: "Google Drive", src: "/logos/google-drive.svg" },
    { name: "Slack", src: "/logos/slack.svg" },
    { name: "Notion", src: "/logos/notion.svg" },
    { name: "Zoom", src: "/logos/zoom.svg" },
    { name: "HubSpot", src: "/logos/hubspot.svg" },
    { name: "Airtable", src: "/logos/airtable.svg" },
    { name: "Trello", src: "/logos/trello.svg" },
    { name: "Zapier", src: "/logos/zapier.svg" },
    { name: "Asana", src: "/logos/asana.svg" },
    { name: "Fathom", inlineSvg: true },
  ];

  const examples: Example[] = [
    {
      icon: MessageSquare,
      name: "Client Updates",
      title: "Ask a question about any client, project, or deal and get an instant, accurate answer.",
      ask: "What's the latest with Acme Corp?",
      response: `Acme Corp: Account Snapshot

- Stage: Contract review (sent Tuesday by Sarah)
- Last touch: Zoom call April 11 with their CTO, Marcus. Flagged concerns about onboarding timeline.
- Open items: revised SOW due Friday (you); legal review pending their side, ETA Monday.
- Context: #acme-deal thread mentions a possible EU expansion (3 seats); CFO confirmed Q2 budget April 9.
- Suggested next step: send the revised SOW today, offer a 15-min call early next week.`,
    },
    {
      icon: FileText,
      name: "Presentation",
      title: "Generate presentations, summaries, or updates using your company's real data.",
      ask: "Create a Q1 board update using our real numbers and recent wins.",
      response: `Q1 Board Update: Draft Deck (8 slides)

1. Q1 at a glance: Revenue $1.42M (+18% QoQ), 7 new logos, NRR 112%
2. Wins: Closed Acme ($240K ACV), 2x Northstar seats, shipped analytics v2
3. Pipeline: $3.8M qualified, 22 late-stage opps, $1.6M Q2 forecast
4. Product: 14 features shipped, AI summaries + SSO highlighted
5. Team: hired 3 (eng, CS, sales), 2 promotions
6. Risks: onboarding capacity tight; one renewal at risk (mitigation in motion)`,
    },
    {
      icon: Calendar,
      name: "Meeting Prep",
      title: "Automatically prep for meetings and send follow-ups, with no manual work.",
      ask: "Prep me for my 10am with Northstar and draft the follow-up.",
      response: `Meeting Prep: Northstar (10:00 AM)
Attendees: Priya (VP Ops), James (CTO)

Context to know:
- Last call (Mar 28): rolling out to their support team (12 seats)
- James's open question: integrate with their ticketing tool?
- Priya: fiscal year ends June 30, wants to wrap before then

Talking points: confirm pilot results (NPS +14), walk through ticketing options, propose 12-seat expansion with June 1 start.
Follow-up email drafted and ready to send.`,
    },
    {
      icon: ListChecks,
      name: "Project Management",
      title: "Create and track team-wide to-dos that update across your systems.",
      ask: "Show me what the team owes this week, with status.",
      response: `Team To-Dos: Week of April 14

Sarah (Sales)
- Done: revised SOW to Acme
- Due Thu: follow up with Globex re: renewal
- Due Fri: Q2 forecast review

Marcus (Eng)
- Done: SSO bug fix
- Due Fri: RFC for ticketing integration
- Overdue: code review backlog (4 open)

Auto-synced from Asana, Notion, and Slack.
Next nudge: Marcus on the code review backlog, 4pm.`,
    },
    {
      icon: Receipt,
      name: "Invoices",
      title: "Generate invoices, reports, or client communications in seconds.",
      ask: "Generate the April invoice for Northstar.",
      response: `INVOICE #2024-0417
Bill to: Northstar Inc., Net 30

1. Platform subscription (12 seats)     $4,800.00
2. Premium support add-on                 $750.00
3. Q1 strategy workshop (Apr 8)         $2,500.00

Total Due:                              $8,050.00

Ready to send to priya@northstar.com.
Logged in QuickBooks, CRM updated, #finance notified.`,
    },
    {
      icon: RefreshCw,
      name: "Status Updates",
      title: "Keep projects updated without chasing anyone for status.",
      ask: "Give me a status across all active client projects.",
      response: `Active Projects: auto-compiled this morning

- Acme Corp (Onboarding): On track. Next milestone data import Apr 22.
- Northstar (Expansion): Slightly behind. Waiting on James for sign-off. Nudge drafted.
- Globex (Renewal): On track. Call booked Apr 25. CSAT +9 pts.
- Initech (Implementation): At risk. No response in 8 days. Escalation ready.

Compiled from Asana, HubSpot, Slack, Gmail. No one was asked for an update.`,
    },
  ];

  const steps = [
    { n: 1, title: "Intake", body: "A guided form captures the essentials: who you are, your team, your voice, and your tools." },
    { n: 2, title: "Setup call", body: "We sit down together, connect your tools live, and shape the brain around how you run." },
    { n: 3, title: "We build it", body: "We assemble your persona, folders, skills, and routines, customized to your business." },
    { n: 4, title: "Training & handoff", body: "We train your team to use it and keep it current, then check back in to make sure it sticks." },
  ];

  return (
    <div className="bg-white font-sans">

      {/* 1. HERO */}
      <section className="relative overflow-hidden text-white">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg,#2a1748 0%, #421f52 55%, #6b3a82 100%)" }}
        />
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{ background: "radial-gradient(circle at 80% 30%, rgba(236,71,149,0.35), transparent 55%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Kicker>AI implementation for small business</Kicker>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
                Give your team a brain that <Gradient>knows your business</Gradient>
              </h1>
              <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-6 max-w-xl">
                We build it in Claude, for small businesses like yours. Your company brain knows your people, your voice, the tools you use and how you actually work, so everyone works from the same context instead of chasing it.
              </p>
              <div
                className="rounded-xl px-5 py-4 mb-8 max-w-xl text-white/95 border-l-4"
                style={{
                  background: "linear-gradient(90deg, rgba(252,136,23,0.18), rgba(236,71,149,0.12))",
                  borderColor: "#fc8817",
                }}
              >
                Set up for you and customized to how your business runs.
              </div>
              <Button
                size="lg"
                className="group rounded-full px-8 py-6 text-lg font-semibold text-white shadow-xl transition-all hover:shadow-2xl"
                style={{ background: WARM }}
                onClick={scrollToMap}
              >
                See how it works
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            <div>
              <HeroOrb />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-6">What is a company brain?</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            A company brain is one shared place, built in Claude, that holds how your business works: your people, your voice, your documents and your rules. It connects to the tools you already use, so anyone on your team can ask a question and get an answer from your own information.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            You may know this as AI implementation, AI integration or AI workflow automation. For us it's one job. We connect your tools, build the workflows your team repeats, and teach everyone to run them, so the whole team uses one system instead of everyone using AI their own way.
          </p>
        </div>
      </section>

      {/* 2. SOUND FAMILIAR */}
      <section className="bg-lbl-paper py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Kicker>Sound familiar?</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              Your company knows a lot. It just lives everywhere.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The context your team needs is scattered across inboxes, docs, chat threads, and people's heads.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {sound.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
                <span
                  className="shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white"
                  style={{ background: WARM }}
                >
                  <AlertCircle className="h-5 w-5" />
                </span>
                <p className="text-gray-700 leading-relaxed pt-1.5">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CompanyBrainMap />

      {/* 3. IMAGINE */}
      <section className="bg-white py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Kicker>Imagine</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              What if everyone on your team had a <Gradient>second brain</Gradient>?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              One that knows your business as well as you do. Hover any card to see what it could return, with your real company context built in.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 relative">
            {examples.map((ex, i) => (
              <ExampleCard key={i} ex={ex} />
            ))}
          </div>
        </div>
      </section>


      {/* 4. THE COMPANY BRAIN HUB */}
      <section className="bg-lbl-paper py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Kicker>The company brain</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              One brain that <Gradient>knows your whole company</Gradient>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              During setup we capture how your business really works. All of it lives in one brain your whole team can draw on.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {hub.map((it) => {
              const Icon = it.icon;
              return (
                <div key={it.title} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <span
                    className="inline-flex w-10 h-10 rounded-xl items-center justify-center text-white mb-3"
                    style={{ background: it.bg }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="font-bold text-lbl-ink mb-1">{it.title}</div>
                  <div className="text-sm text-gray-600">{it.body}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="relative overflow-hidden text-white">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg,#2a1748 0%, #421f52 55%, #6b3a82 100%)" }}
        />
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{ background: "radial-gradient(circle at 80% 30%, rgba(236,71,149,0.35), transparent 55%)" }}
        />
        <div className="relative max-w-[880px] mx-auto px-4 sm:px-6 py-20 md:py-24 text-center">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-lbl-orange mb-4">
            In their words
          </div>
          <div className="text-6xl leading-none font-serif text-lbl-orange mb-2" aria-hidden="true">
            &ldquo;
          </div>
          <blockquote className="text-2xl md:text-3xl font-bold leading-snug text-white mb-8">
            It actually knows how our company works. Instead of everyone hunting for context, the whole team pulls from the same shared brain.
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img
              src="/molly-papermaster.png"
              alt="Molly Papermaster"
              className="h-[58px] w-[58px] rounded-full object-cover border border-white/25"
            />
            <div className="text-left">
              <div className="font-bold text-white">Molly Papermaster</div>
              <div className="text-white/70 text-sm">Chief of Staff, The Engine</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONNECT THE TOOLS */}
      <section className="bg-white py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Kicker>Rich context</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              We connect the tools you already use
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your brain plugs into your existing systems for rich, live context, so instead of jumping between platforms, your team works from a single source of truth.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {connectors.map((c) => (
              <div
                key={c.name}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-3 aspect-square"
              >
                {c.inlineSvg ? (
                  <svg viewBox="0 0 24 24" className="h-8 w-8" stroke="#6d5efc" strokeWidth="2" strokeLinecap="round" fill="none" aria-hidden="true">
                    <path d="M5 10v4" />
                    <path d="M9 6.5v11" />
                    <path d="M13 8.5v7" />
                    <path d="M17 11v2" />
                  </svg>
                ) : (
                  <img src={c.src} alt={c.name} className="h-8 w-8 object-contain" />
                )}
                <div className="text-sm font-medium text-lbl-ink">{c.name}</div>
              </div>
            ))}
          </div>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mt-8">
            These are some of the most familiar ones. There is no set list: Claude works with hundreds of tools, and we can connect custom ones too.
          </p>
        </div>
      </section>



      {/* 7. WHAT YOUR TEAM GETS */}
      <section className="bg-white py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Kicker>What your team gets</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              A brain that's built, organized, and set to <Gradient>keep itself fresh</Gradient>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We don't hand you a chatbot. We hand you a structured system, set up around how your company works.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Workspace panel */}
            <div
              className="rounded-2xl p-6 md:p-8 text-white font-mono text-sm leading-7"
              style={{
                background: "linear-gradient(160deg,#421f52 0%, #2a1748 100%)",
                boxShadow: "0 30px 60px -20px rgba(20,10,40,0.4)",
              }}
            >
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 mb-4">
                <FolderOpen className="w-3.5 h-3.5" /> Your company workspace
              </div>
              <div>
                <div><span className="text-orange-300">your-company/</span></div>
                <div className="pl-4"><span className="text-orange-200">CLAUDE.md</span>          <span className="text-white/40"># company persona</span></div>
                <div className="pl-4"><span className="text-orange-200">org-narrative.md</span>   <span className="text-white/40"># how you operate</span></div>
                <div className="pl-4"><span className="text-orange-200">routines.md</span>        <span className="text-white/40"># your cadence</span></div>
                <div className="pl-4"><span className="text-orange-200">manifest.csv</span>       <span className="text-white/40"># where to look</span></div>
                <div className="pl-4"><span className="text-orange-200">brand-guidelines</span></div>
                <div className="pl-4"><span className="text-orange-300">skills/</span></div>
                <div className="pl-8"><span className="text-orange-300">daily-brief/</span></div>
                <div className="pl-8"><span className="text-orange-300">update-context/</span></div>
                <div className="pl-8"><span className="text-orange-300">meeting-sync/</span>     <span className="text-white/40"># routine</span></div>
                <div className="pl-8"><span className="text-orange-300">email-sync/</span>       <span className="text-white/40"># routine</span></div>
                <div className="pl-8"><span className="text-orange-300">calendar-sync/</span>    <span className="text-white/40"># routine</span></div>
                <div className="pl-4"><span className="text-orange-300">team/</span>              <span className="text-white/40"># a space per person</span></div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-5">
              {/* Persona */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: PURPLE }}>
                    <Brain className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-bold text-lbl-ink text-lg leading-tight">A company persona</div>
                    <div className="text-sm text-lbl-magenta font-medium">Your brain's operating system</div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  A living profile of who you are, your voice, your team, and how you work, so every answer starts from your context.
                </p>
              </div>

              {/* 2 skills */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: PURPLE }}>
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-bold text-lbl-ink text-lg leading-tight">2 skills</div>
                    <div className="text-sm text-lbl-magenta font-medium">The moves your team runs on demand</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-lbl-magenta/10 text-lbl-magenta shrink-0">Daily Brief</span>
                    <p className="text-sm text-gray-700"><span className="font-semibold text-lbl-ink">What matters today.</span> A morning rundown of priorities, meetings, and open threads.</p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-lbl-magenta/10 text-lbl-magenta shrink-0">Update Context</span>
                    <p className="text-sm text-gray-700"><span className="font-semibold text-lbl-ink">Teach it something new.</span> Add a client, a change, or a decision in seconds.</p>
                  </div>
                </div>
              </div>

              {/* 3 routines */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: WARM }}>
                    <RefreshCw className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-bold text-lbl-ink text-lg leading-tight">3 background routines</div>
                    <div className="text-sm text-lbl-magenta font-medium">Keep the brain fresh, on their own</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    ["Meeting Sync", "Pulls notes and decisions from your meetings into the brain."],
                    ["Email Sync", "Surfaces what changed in your inbox that the team should know."],
                    ["Calendar Sync", "Keeps the brain aware of what's coming up, every day."],
                  ].map(([tag, body]) => (
                    <div key={tag} className="flex gap-3 items-start">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-100 text-lbl-orange shrink-0">{tag}</span>
                      <p className="text-sm text-gray-700">{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW WE GET THERE */}
      <section id="get-there" className="bg-lbl-paper py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Kicker>How we get there</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              Set up <Gradient>with you</Gradient>, around how you actually work
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              This isn't software you install and figure out alone. It's a setup conversation. We help you decide what your brain should know and build it with you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {steps.map((s) => (
              <div key={s.n} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <span
                  className="inline-flex w-10 h-10 rounded-xl items-center justify-center text-white font-bold mb-4"
                  style={{ background: WARM, boxShadow: "0 8px 20px -8px rgba(236,71,149,0.5)" }}
                >
                  {s.n}
                </span>
                <div className="font-bold text-lbl-ink text-lg mb-2">{s.title}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="group rounded-full px-8 py-6 text-lg font-semibold text-white shadow-xl transition-all hover:shadow-2xl"
              style={{ background: WARM }}
            >
              <a
                href="https://calendly.com/karen-launchbylunch/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('book_consultation', { location: 'company_brain' })}
              >
                Let's map your company brain
                <ArrowRight className="ml-2 h-5 w-5 inline transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-white py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Kicker>Pricing</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">
              Simple pricing that <Gradient>scales with your team</Gradient>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              One setup to stand up your company brain, then grow it as your team and tools grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-[900px] mx-auto">
            {/* Standard Company Brain */}
            <div className="bg-white rounded-2xl border-2 border-lbl-orange shadow-lg overflow-hidden">
              <div
                className="px-7 py-6 text-white"
                style={{ background: "linear-gradient(96deg,#421f52 0%,#9b2a7a 42%,#ec4795 68%,#fc8817 100%)" }}
              >
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/85 mb-3">
                  Standard Company Brain
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-white/85">Starts at</span>
                  <span className="text-4xl font-extrabold">$15K</span>
                </div>
              </div>
              <div className="p-7">
                <ul className="space-y-4 mb-8">
                  {[
                    "Intake call",
                    "5 tool connectors",
                    "25 documents",
                    "Setup for up to 15 people",
                    "2 hours of training for the team",
                    "Ownership handoff",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span
                        className="shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-white"
                        style={{ background: WARM }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  size="lg"
                  className="group w-full rounded-full px-8 py-6 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl"
                  style={{ background: WARM }}
                >
                  <a
                    href="https://calendly.com/karen-launchbylunch/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('book_consultation', { location: 'company_brain' })}
                  >
                    Get started
                    <ArrowRight className="ml-2 h-5 w-5 inline transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Add-on card */}
            <div
              className="rounded-2xl border border-lbl-orange/20 p-7"
              style={{ background: "linear-gradient(160deg,#fff4ec 0%,#fdeaf3 100%)" }}
            >
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-lbl-eggplant mb-3">
                Add on anytime
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                Scale your brain as your business grows. Expand any part of your plan when you need to.
              </p>
              <ul className="space-y-4">
                {["Additional documents", "Additional connectors", "Additional team members"].map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span
                      className="shrink-0 h-6 w-6 rounded-md flex items-center justify-center text-white"
                      style={{ background: WARM }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lbl-paper py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Kicker>Common questions</Kicker>
            <h2 className="text-4xl md:text-5xl font-extrabold text-lbl-ink mb-4">Questions owners ask us</h2>
          </div>
          <div className="space-y-5">
            {[
              ["What does a company brain cost?", "The standard company brain starts at $15,000. That covers an intake call, 5 tool connections, 25 documents, setup for up to 15 people, 2 hours of training for the team and an ownership handoff. Larger builds run up to $50,000, depending on scope. You'll know the price before any work starts."],
              ["What comes with it?", "A profile of your company, your voice and how you work, 2 skills your team runs on demand, 3 background routines that keep it current, and a space for each person."],
              ["Is a company brain the same as AI automation?", "Automation is one part of it. The brain holds what your company knows. The AI workflows put that knowledge to work on repeat jobs, like a morning rundown or pulling the decisions out of a meeting. A person stays in the loop on important work like client emails and financial reports."],
              ["Which tools does it connect to?", "There is no set list. Gmail, Google Calendar, Google Drive, Slack, Notion, Zoom, HubSpot and Asana are some of the most familiar. Claude works with hundreds of tools, and we can connect custom ones too. The standard setup includes 5 connections, and you can add more anytime."],
              ["Who can see what?", "We agree on who can see what before we connect anything, and a person stays in the loop on important work like client emails and financial reports."],
              ["Do we have to set it up ourselves?", "No. We build it with you in four steps: a guided intake, a setup call, the build, then training and handoff. Then we check back in to make sure it sticks."],
              ["What if we're not sure where AI fits yet?", "Start with an audit. We look at how your company works, then plan where AI is worth the money."],
            ].map(([question, answer]) => (
              <div key={question} className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
                <h3 className="text-xl font-bold text-lbl-ink mb-3">{question}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{answer}</p>
                {question === "What if we're not sure where AI fits yet?" && (
                  <a href="/ai-consultant-small-business-boston" className="block mt-4 text-lg font-semibold underline text-lbl-ink hover:text-lbl-orange">See how the audit works</a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
