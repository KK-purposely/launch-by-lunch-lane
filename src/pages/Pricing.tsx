import BBBSeal from "@/components/BBBSeal";
import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cards, ServiceCard } from "@/components/services/ServiceCards";
import katherineOtwayPhoto from "@/assets/katherine-otway.jpg.asset.json";
import anthropicLogo from "@/assets/anthropic-certified.png.asset.json";
import harvardLogo from "@/assets/harvard-logo.png.asset.json";
import cicLogo from "@/assets/cic-logo.png.asset.json";
import softheonLogo from "@/assets/softheon-logo.png.asset.json";
import surfsideLogo from "@/assets/surfside-logo.png.asset.json";
import elixrLogo from "@/assets/elixr-logo.png.asset.json";
import theEngineLogo from "@/assets/the-engine-logo.png.asset.json";
import womenApplyingAiLogo from "@/assets/women-applying-ai-logo.png.asset.json";
import greaterBostonChamberLogo from "@/assets/greater-boston-chamber.png.asset.json";
import katLazellPhoto from "@/assets/testimonial-kat-lazell.jpg";
import amandaSwiatochaPhoto from "@/assets/testimonial-amanda-swiatocha.jpg";
import jessLynchPhoto from "@/assets/testimonial-jess-lynch.jpg";
import {
  Check,
  Compass,
  ClipboardList,
  Presentation,
  Workflow,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import Footer from "@/components/Footer";
import { trackEvent } from "@/lib/analytics";

const DISCOVERY_URL = "https://calendly.com/karen-launchbylunch/30min";
const LUMA_URL = "https://luma.com/launchbylunch";

function LogoMark({
  name,
  src,
  scale = 1,
  filter = "grayscale(1) brightness(0) invert(1)",
}: {
  name: string;
  src?: string;
  scale?: number;
  filter?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;
  return (
    <div
      className="flex items-center justify-center h-12 sm:h-14 px-2 group"
      title={name}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          loading="lazy"
          className="max-h-full max-w-[140px] w-auto object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
          style={{ filter, transform: `scale(${scale})` }}
        />
      ) : (
        <span className="text-center text-white/60 group-hover:text-white transition-colors duration-300 text-sm sm:text-base font-semibold uppercase tracking-[0.14em] leading-tight">
          {name}
        </span>
      )}
    </div>
  );
}

const investmentBlocks = [
  {
    title: "Program pricing",
    body:
      "Implementation pricing depends on scope: team size, how many workflows we build, and how deep the training goes. We scope it with you after the assessment, so the number reflects your business, not a package.",
  },
  {
    title: "Why we start with an assessment",
    body:
      "We listen before we build anything. The assessment makes sure we build the workflows that actually save you money, not the flashy ones that do not. It usually pays for itself by keeping the build focused.",
  },
  {
    title: "What you should expect",
    body:
      "Two things, every time: save money, and scale in a way you could not before. If AI is not worth it for a given problem, we will tell you.",
  },
  {
    title: "How payment works",
    body:
      "50% upfront and 50% on delivery for builds and implementations. Retainers billed monthly. Strategic implementations include 30 days of support after launch. Cards and bank transfer accepted.",
  },
];

const stats = [
  { num: "2,500+", label: "Automations built" },
  { num: "100+", label: "AI courses and workshops taught" },
  { num: "Certified", label: "Anthropic Certified Partner" },
  { num: "Top 100", label: "Voice, Massachusetts AI Coalition (Karen Kelly)" },
];

const logos: { name: string; src?: string; scale?: number; filter?: string }[] = [
  { name: "Adobe", src: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Adobe_Corporate_logo.svg" },
  { name: "KPMG", src: "https://upload.wikimedia.org/wikipedia/commons/d/db/KPMG_blue_logo.svg" },
  { name: "Harvard", src: harvardLogo.url, filter: "none" },
  { name: "Bank of America", src: "https://upload.wikimedia.org/wikipedia/commons/2/20/Bank_of_America_logo.svg" },
  { name: "Techstars", src: "https://upload.wikimedia.org/wikipedia/commons/4/48/Techstars_logo.png" },
  { name: "Greater Boston Chamber of Commerce", src: greaterBostonChamberLogo.url, scale: 1.5 },
  { name: "Softheon", src: softheonLogo.url },
  { name: "The Engine", src: theEngineLogo.url, scale: 1.5 },
  { name: "Women Applying AI", src: womenApplyingAiLogo.url },
  { name: "Elixr", src: elixrLogo.url, filter: "none" },
  { name: "Surfside Capital", src: surfsideLogo.url },
  { name: "CIC", src: cicLogo.url },
];

const testimonials = [
  {
    quote:
      "Within 45 minutes we had built our first app with AI. Karen is incredibly relatable and makes the complex seem easy, leading to her session being the most talked about of the day.",
    name: "Jess Lynch",
    title: "Founding Partner, FoundersEdge",
    image: jessLynchPhoto,
  },
  {
    quote:
      "I had high expectations but she surpassed all of them. She received the highest scores of any meeting we had ever had.",
    name: "Amanda Swiatocha",
    title: "CMO, Softheon (EmpowerHER)",
    image: amandaSwiatochaPhoto,
  },
  {
    quote:
      "Karen's AI workshop at the CIC accelerator was invigorating and clarifying for many non-technical founders in the room. You could feel the energy shift from intimidation to curiosity, to momentum.",
    name: "Kat Lazell",
    title: "Senior Program Manager, Cambridge Innovation Center (CiC)",
    image: katLazellPhoto,
  },
];

const faqs = [
  {
    q: "What is AI automation for small business?",
    a: "AI automation for small business means using artificial intelligence to handle repetitive, time-consuming tasks that currently drain your team's energy. At Launch by Lunch, we use Claude as a central intelligence layer that connects the tools you already use, your email, calendar, CRM, documents, Slack, and more, so they can communicate with each other seamlessly. Instead of jumping between a dozen apps to find information or complete a workflow, you get a single pane of glass where AI handles the repetitive work across all of them. This means less manual data entry, fewer missed follow-ups, faster response times to customers, and more hours in your week to focus on growing the business rather than managing it.",
  },
  {
    q: "How can a small business owner actually start using AI?",
    a: "The best way to start is by picking one or two repetitive workflows that are eating up your team's time, things like inbox triage, meeting follow-ups, daily reporting, or lead routing. We help you map those workflows and then let Claude orchestrate them across your existing tools. Because Claude can connect to nearly every platform you already pay for, you don't need to rip anything out or buy a whole new software stack. You simply add an intelligence layer on top that ties everything together. Most small business owners are surprised by how quickly they see results, often within the first few weeks, because the AI is working with the tools and processes your team already knows.",
  },
  {
    q: "Do I need new software or expensive tools to add AI to my business?",
    a: "No. One of the biggest misconceptions about AI for small business is that you need to invest in expensive new software or rip out your existing systems. The reality is that most small businesses already have the tools they need. We use Claude as the connective tissue between your existing platforms, giving you one place to ask questions, take action, and get work done across email, documents, calendar, CRM, project management, and more. You don't need to buy a stack of new software or pay for another dozen subscriptions. The value comes from making what you already own work together intelligently, not from adding more complexity to your tech stack.",
  },
  {
    q: "What is a single pane of glass for AI?",
    a: "A single pane of glass means one unified interface, powered by Claude, where you can see, understand, and act on information from every tool your business runs on. Instead of context-switching between ten different browser tabs, five apps, and a scattered inbox, you ask once and Claude pulls the right data, summarizes it, drafts a response, schedules a meeting, or executes a workflow across all connected systems. For a small business owner, this is transformative. You no longer have to hunt through spreadsheets for a customer note or dig through Slack to find a decision. Everything is accessible, actionable, and connected in one intelligent workspace.",
  },
  {
    q: "Is AI safe for a small business to adopt?",
    a: "Yes, when it is set up thoughtfully and with the right guardrails. We help small business owners adopt AI in a people-first way, which means clear role-based access controls, data privacy protections, and a phased rollout that brings your team along rather than surprising them. Claude operates within the permissions of the tools you already use, so it cannot access what your employees cannot access. We also help you establish review checkpoints for high-stakes workflows, like customer communications or financial reporting, so a human stays in the loop where it matters. The goal is to make your business faster and more efficient without ever compromising trust, accuracy, or security.",
  },
  {
    q: "How long does it take to see results from AI automation?",
    a: "Most small businesses see meaningful time savings within the first few weeks of implementation. Once Claude is wired into your core tools as a single pane of glass, the repetitive work that used to eat hours of your week, generating reports, scheduling meetings, drafting follow-up emails, routing leads, updating spreadsheets, gets handled automatically or with minimal input. The timeline depends on the complexity of your workflows, but because we build on top of tools your team already uses, there is no steep learning curve or months-long migration. Your people continue working the way they always have, except now Claude is working alongside them, handling the busywork so they can focus on the strategy, the relationships, and the creative problem-solving that actually grows the business.",
  },
];

const processSteps = [
  { num: "01", title: "Leadership Coaching & Messaging", icon: Compass, desc: "Help executives communicate the 'why' so AI feels like an upgrade, not a threat." },
  { num: "02", title: "Tool and Process Audit", icon: ClipboardList, desc: "Helps us understand how you work and what subscriptions you can drop." },
  { num: "03", title: "Custom Build & Adoption Roadmap", icon: Workflow, desc: "A phased plan built around your team's pace, starting with quick wins." },
  { num: "04", title: "Hands-On Team Training", icon: Presentation, desc: "Role-specific workshops that meet every person where they are. No one gets left behind." },
  { num: "05", title: "Measure, Iterate & Sustain", icon: RefreshCw, desc: "Ongoing check-ins to track what's landing and where to go next." },
];

const phaseLabels = ["One", "Two", "Three", "Four", "Five"];

const ProcessTimeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="pt-10 pb-16 sm:pt-8 sm:pb-20 bg-white border-b">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-6">
          <div className="eyebrow mb-3">YOUR PATH</div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--lbl-eggplant)]">
            How we work with you.
          </h2>
        </div>

        <div className="relative">
          {/* Desktop decorative curved path */}
          <svg
            className="hidden md:block absolute top-[48px] left-0 w-full h-16 pointer-events-none"
            preserveAspectRatio="none"
            viewBox="0 0 1200 64"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="timelinePath" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--lbl-ink)" />
                <stop offset="50%" stopColor="var(--lbl-magenta)" />
                <stop offset="100%" stopColor="var(--lbl-orange)" />
              </linearGradient>
            </defs>
            <path
              d="M0 32C100 32 140 0 240 0C340 0 380 64 480 64C580 64 620 0 720 0C820 0 860 64 960 64C1060 64 1100 32 1200 32"
              fill="none"
              stroke="url(#timelinePath)"
              strokeWidth="1.5"
              strokeDasharray="8 6"
              opacity="0.4"
              className="animate-dash-flow"
            />
          </svg>

          {/* Mobile vertical track */}
          <div className="md:hidden absolute left-8 top-2 bottom-2 w-1 rounded-full" />
          <motion.div
            className="md:hidden absolute left-8 top-2 w-1 bg-gradient-to-b from-lbl-ink via-lbl-magenta to-lbl-orange rounded-full"
            initial={{ height: 0 }}
            animate={isInView ? { height: "calc(100% - 1rem)" } : { height: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />

          <div className="relative flex flex-col md:flex-row justify-between items-start gap-10 md:gap-4">
            {processSteps.map((step, i) => {
              const isEven = i % 2 === 1;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.55, delay: 0.25 + i * 0.18, ease: "easeOut" }}
                  className={`relative flex-1 flex flex-row md:flex-col items-start md:items-center gap-5 md:gap-0 text-left md:text-center group ${isEven ? "md:mt-16" : ""}`}
                >
                  <div className="relative z-10 shrink-0 w-14 h-14 md:w-[72px] md:h-[72px] rounded-2xl bg-gradient-to-br from-lbl-ink via-lbl-magenta to-lbl-orange text-white flex items-center justify-center text-lg md:text-xl font-extrabold shadow-xl shadow-lbl-ink/10 mb-0 md:mb-8 group-hover:-translate-y-1 transition-transform duration-300">
                    {parseInt(step.num)}
                    <div className="absolute top-2 left-3 w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/40 blur-sm" />
                  </div>
                  <div className="flex-1 pt-1 md:pt-0">
                    <p className="text-[10px] md:text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--lbl-orange)] opacity-80 mb-1.5">
                      Phase {phaseLabels[i]}
                    </p>
                    <h3 className="text-base md:text-lg font-semibold text-[var(--lbl-eggplant)] mb-1.5 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed max-w-[220px]">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "var(--lbl-paper)" }}>

      {/* ── Hero ── */}
      <section className="bg-hero-soft">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-12 sm:pb-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="eyebrow mb-3">SERVICES</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-4">
              <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent leading-[1.1]">
                Approachable AI,<br /><span className="whitespace-nowrap">sticky results.</span>
              </span>
            </h1>
            <hr className="brand-rule mx-auto mb-5" />
            <p className="text-xl sm:text-[22px] leading-relaxed text-[var(--lbl-eggplant)] mb-7">
              We work exclusively with small businesses. Start wherever you are, from a free call
              to a fully built system. Every engagement is designed so your team keeps the results
              without staying dependent on us.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <a href={DISCOVERY_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location: 'services' })} className="btn-cta group">
                Book a free discovery call
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#proof"
                className="inline-flex items-center gap-2 h-[52px] px-6 rounded-full font-semibold text-[var(--lbl-eggplant)] border-2 border-[var(--lbl-eggplant)] hover:bg-[var(--lbl-eggplant)] hover:text-white transition-colors"
              >
                See our track record
              </a>
            </div>
            <div className="mt-5 flex justify-center min-h-[52px]"><BBBSeal /></div>
          </div>
        </div>
      </section>

      <ProcessTimeline />

      {/* ── Service cards stack ── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
          {cards.map((c) => (
            <ServiceCard key={c.name} card={c} />
          ))}
        </div>
      </section>

      {/* ── ROI Calculator section ── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--lbl-eggplant)] to-[var(--lbl-orange)] p-6 sm:p-10 md:p-12">
            <div className="absolute top-0 right-0 w-56 h-56 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
            <div className="relative max-w-2xl">
              <div className="eyebrow text-white/80 mb-3">ROI CALCULATOR</div>
              <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.05] tracking-[-0.02em] text-white mb-4">
                Not sure AI is worth the money?
              </h2>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-6">
                Try our ROI calculator and see what AI automation could save your business in hours and dollars before you spend anything.
              </p>
              <a
                href="https://roicalculator.launchbylunch.co/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('roi_calculator_click', { location: 'services' })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--lbl-eggplant)] font-semibold text-base rounded-full hover:bg-white/90 transition-colors duration-200 group"
              >
                Try our ROI calculator
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Investment section ── */}
      <section className="py-20 sm:py-28" style={{ background: "linear-gradient(180deg, #faf0ec 0%, #f7f7f7 100%)" }}>
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <div className="eyebrow mb-4">INVESTMENT</div>
            <h2 className="text-balance text-[36px] sm:text-[52px] font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--lbl-eggplant)]">
              How we think about <span className="gradient-text grad-warm">investment</span>.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {investmentBlocks.map((b) => (
              <div
                key={b.title}
                className="bg-white rounded-2xl p-8 border"
                style={{ boxShadow: "0 8px 24px rgba(23,10,31,0.06)" }}
              >
                <h3 className="text-xl font-semibold text-[var(--lbl-eggplant)] mb-3">{b.title}</h3>
                <p className="text-lg text-gray-700 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Proof / dark section ── */}
      <section id="proof" className="py-20 sm:py-28 bg-ink text-white">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="eyebrow text-center mb-4">TRACK RECORD</div>
          <h2 className="text-center text-balance gradient-text grad-warm text-[40px] sm:text-[64px] font-semibold leading-[1.05] tracking-[-0.02em] mb-6">
            The receipts.
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mt-14 mb-10">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-[42px] sm:text-[56px] font-semibold leading-none tracking-tight text-[var(--lbl-orange)]"
                  style={{ fontWeight: 700 }}
                >
                  {s.num}
                </div>
                <div className="mt-3 text-[var(--lbl-lilac)] text-base leading-snug">
                  {s.label}
                </div>
                {s.label === "Anthropic Certified Partner" && (
                  <div className="mt-4 flex justify-center">
                    <img
                      src={anthropicLogo.url}
                      alt="Anthropic Certified Partner"
                      className="h-12 w-auto opacity-90"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* featured Katherine Otway quote */}
          <figure className="mt-16 max-w-4xl mx-auto bg-white/5 backdrop-blur-sm border-l-4 border-[var(--lbl-orange)] rounded-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <img
                src={katherineOtwayPhoto.url}
                alt="Katherine Otway, Chief Marketing Officer at The Engine"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover shrink-0"
                loading="lazy"
              />
              <div>
                <blockquote className="text-lg md:text-xl text-white/90 leading-relaxed italic">
                  &ldquo;Launch by Lunch built something that fits our existing tool stack and the requirements of how we do our work every day. And that made the investment worth it.&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-base font-semibold text-white">
                  Katherine Otway
                  <span className="block font-normal text-[var(--lbl-lilac)]">Chief Marketing Officer, The Engine</span>
                </figcaption>
              </div>
            </div>
          </figure>

          {/* trusted-by strip */}
          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="text-center text-xs uppercase tracking-widest mb-5">
              Trusted by teams at
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8 items-center">
              {logos.map((l) => (
                <LogoMark key={l.name} {...l} />
              ))}
            </div>
          </div>

          {/* testimonials */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-7 overflow-hidden"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-[5px]"
                  style={{ background: "var(--grad-brand)" }}
                  aria-hidden
                />
                <blockquote className="text-lg leading-relaxed text-white/90 mb-5">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-white/20 shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-sm text-[var(--lbl-lilac)]">{t.title}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <div className="eyebrow mb-4">FAQ</div>
            <h2 className="text-balance text-[36px] sm:text-[52px] font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--lbl-eggplant)]">
              Common <span className="gradient-text grad-warm">questions</span>.
            </h2>
          </div>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="bg-[var(--lbl-paper)] rounded-2xl p-7 sm:p-8 border"
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-[var(--lbl-eggplant)] mb-3">
                  {f.q}
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        className="py-24 sm:py-32"
        style={{ background: "linear-gradient(120deg, #f1ebf7 0%, #faf0ec 55%, #ffffff 100%)" }}
      >
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="gradient-text text-[42px] sm:text-[68px] font-semibold leading-[1.05] tracking-[-0.02em] mb-8 max-w-3xl mx-auto">
            Ready to put AI to work?
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-5 mb-8">
            <a href={DISCOVERY_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location: 'services' })} className="btn-cta group">
              Book a free discovery call
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={LUMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('event_registration_click', { location: 'services' })}
              className="inline-flex items-center gap-2 h-[52px] px-7 rounded-full font-semibold text-[var(--lbl-eggplant)] border-2 border-[var(--lbl-eggplant)] hover:bg-[var(--lbl-eggplant)] hover:text-white transition-colors"
            >
              See the workshop calendar
            </a>
          </div>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            We work exclusively with small businesses. No jargon. No enterprise sales pitch. Just a
            conversation.
          </p>
          <div className="mt-8 flex justify-center">
            <BBBSeal />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
