import { useRef, useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Check, Target, Sprout, Handshake, MessageCircle, ChevronDown, Mail, FileText, Calendar, Search, Workflow, Presentation, RefreshCw } from "lucide-react";
import { motion, useInView, useAnimation } from "framer-motion";
import { BrainOrb } from "@/components/visuals/BrainOrb";
import { TrainingScene } from "@/components/visuals/TrainingScene";
import { RoadmapScene } from "@/components/visuals/RoadmapScene";
import Footer from "@/components/Footer";
import trustedByImg from "@/assets/trusted-by.png";
import { indexQuestions } from "@/lib/structured-data";
import { trackEvent } from "@/lib/analytics";

/* ── Scroll-triggered wrapper ── */
const Reveal = ({ children, className = "", delay = 0, margin = "-80px" }: { children: React.ReactNode; className?: string; delay?: number; margin?: "-80px" | "0px" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ── Data ── */
const culturePoints = [
  {
    icon: Target,
    title: "We listen before we build anything",
    desc: "Every team is different. We start with your hesitations, your goals, your people's reality before we recommend a single tool.",
  },
  {
    icon: Sprout,
    title: "Habits over one-time training",
    desc: "We don't drop a playbook and disappear. We build the routines that make AI a natural part of how your team works every day.",
  },
  {
    icon: Handshake,
    title: "Your people come along for the ride",
    desc: "Nobody gets left behind or blindsided. We bring your whole team forward together, at a pace that feels right.",
  },
];

const aiTasks = [
  { label: "Compiling weekly reports", ai: true },
  { label: "Scheduling and follow-ups", ai: true },
  { label: "Drafting first versions", ai: true },
  { label: "Client strategy and relationships", ai: false },
  { label: "Creative thinking and decisions", ai: false },
  { label: "The work that actually grows the business", ai: false },
];

const steps = [
  { icon: MessageCircle, title: "Leadership Coaching & Messaging", desc: "Help executives communicate the 'why' so AI feels like an upgrade, not a threat." },
  { icon: Search, title: "Tool and Process Audit", desc: "Helps us understand how you work and what subscriptions you can drop." },
  { icon: Workflow, title: "Custom Build & Adoption Roadmap", desc: "A phased plan built around your team's pace, starting with quick wins." },
  { icon: Presentation, title: "Hands-On Team Training", desc: "Role-specific workshops that meet every person where they are. No one gets left behind." },
  { icon: RefreshCw, title: "Measure, Iterate & Sustain", desc: "Ongoing check-ins to track what's landing and where to go next." },
];

const homeServices = [
  {
    title: "Custom AI Workflows", href: "/services#custom-workflows",
    graphic: <BrainOrb label={<span className="tracking-normal">Custom<br />Workflows</span>} />,
    background: "linear-gradient(135deg,#2a1748,#421f52,#6b3a82)",
    desc: "We build AI around the way your team already works, from one shared company brain to the daily tasks that eat your week.",
    links: [{ label: "Company brain", href: "/company-brain" }, { label: "Chief of Staff", href: "/services#chief-of-staff" }, { label: "Dashboards", href: "/dashboard" }],
  },
  {
    title: "AI Team Training", href: "/claude-code", graphic: <TrainingScene />,
    background: "linear-gradient(135deg,#b21f63,#ec4795 60%,#f68bb8)",
    fullPanel: true,
    desc: "Hands-on Claude training for your whole team, using your real work. In Massachusetts, a state grant may reimburse part or all of the cost.",
    links: [{ label: "Public workshops", href: "https://luma.com/launchbylunch" }, { label: "Training grant", href: "/comm-corp-express-ai-training-in-ma" }],
  },
  {
    title: "AI Strategic Roadmaps", href: "/ai-consultant-small-business-boston", graphic: <RoadmapScene />,
    background: "linear-gradient(135deg,#fc8817,#ffa84a 60%,#ffc98a)",
    fullPanel: true,
    desc: "We look at how your company works, then give you one plan: where AI is worth the money, and where it isn't.",
    links: [{ label: "Monthly support", href: "/services#monthly-support" }],
  },
];

const HomeServiceCard = ({ card }: { card: typeof homeServices[number] }) => (
  <article className="flex flex-col h-full min-w-0 bg-white rounded-3xl border border-gray-200 overflow-hidden hover:border-lbl-orange hover:shadow-xl transition-all duration-300">
    <Link to={card.href} tabIndex={-1} aria-hidden="true" className="h-52 md:h-60 flex items-center justify-center overflow-hidden shrink-0" style={{ background: card.background }}>
      <div className={card.fullPanel ? "w-full h-full" : "w-[188px] md:w-[216px]"}>{card.graphic}</div>
    </Link>
    <div className="flex flex-col flex-1 min-w-0 p-5 lg:p-6">
      <h3 className="mb-5">
        <Link to={card.href} className="group flex items-center justify-between gap-2 w-full min-h-[52px] px-4 py-3 rounded-full bg-gradient-to-r from-lbl-ink to-lbl-orange hover:from-lbl-orange hover:to-lbl-ink text-white font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl">
          <span>{card.title}</span><ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </h3>
      <p className="text-lg text-gray-600 leading-relaxed mb-5">{card.desc}</p>
      <div className={`mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 ${card.title === "Custom AI Workflows" ? "xl:-mx-2" : ""}`}>
        {card.links.map((link) => link.href.startsWith("https://") ? (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-[15px] whitespace-nowrap font-semibold text-lbl-ink underline hover:text-lbl-orange"
            onClick={() => trackEvent('event_registration_click', { location: 'index_services' })}>{link.label}</a>
        ) : <Link key={link.href} to={link.href} className="inline-flex items-center min-h-11 text-[15px] whitespace-nowrap font-semibold text-lbl-ink underline hover:text-lbl-orange">{link.label}</Link>)}
      </div>
    </div>
  </article>
);

/* Page */
const Index = () => {
  return (
    <>

      <div className="min-h-screen flex flex-col bg-white">

        {/* ═══ HERO ═══ */}
        <section className="pt-8 pb-10 md:pt-10 md:pb-12 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-3 text-center">
            <img src="/lovable-uploads/8f3eba1c-0f11-4411-9774-5671f6239bf2.png" alt="Launch by Lunch Logo" className="h-20 w-auto" fetchPriority="high" />
            <motion.span className="inline-flex items-center px-4 py-1.5 rounded-full bg-lbl-orange/10 border border-lbl-orange/30 text-lbl-orange text-sm md:text-base font-semibold tracking-wider uppercase"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
              AI Automation for Small Business
            </motion.span>
            <motion.h1 className="text-4xl md:text-5xl font-bold leading-[1.1]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
              <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">Same Team.<br className="md:hidden" />{" "}<span className="whitespace-nowrap">New Superpowers.</span></span>
            </motion.h1>
            <motion.p className="text-xl md:text-2xl text-lbl-ink leading-snug font-semibold" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}>
              Helping small businesses save and scale with AI.
            </motion.p>
            <p className="text-lg md:text-xl font-normal text-gray-700 max-w-3xl leading-relaxed">
              We train your team and build AI workflows with Claude, for small and mid-size businesses in Massachusetts, Rhode Island, Connecticut and New Hampshire.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5 mt-1">
              <Button size="lg" className="group bg-gradient-to-r from-lbl-ink to-lbl-orange hover:from-lbl-orange hover:to-lbl-ink text-white px-8 py-6 text-lg rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => { trackEvent('book_consultation', { location: 'index_hero' }); window.open("https://calendly.com/karen-launchbylunch/30min", "_blank"); }}>
                <span className="flex items-center gap-2">Book a Consultation<ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" /></span>
              </Button>
              <motion.div className="inline-flex items-center justify-center gap-3 px-4 py-2.5 rounded-full bg-background border border-lbl-lilac/40 shadow-sm transition-colors duration-300 hover:border-lbl-orange/40"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}>
                <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-lbl-ink/70">Proudly certified</span>
                <div className="h-4 w-px bg-lbl-lilac/50" />
                <img src="/lovable-uploads/claude-partner-network.png" alt="Claude Partner Network logo" className="h-10 w-auto" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section id="what-we-do" className="pt-10 pb-12 md:pt-12 md:pb-20 bg-lbl-paper">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal className="text-center mb-7 md:mb-8" margin="0px">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance text-lbl-ink">
                AI training and workflows, built around your team.
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {homeServices.map((card, i) => <Reveal key={card.title} delay={i * 0.1} margin="0px"><HomeServiceCard card={card} /></Reveal>)}
            </div>
            <Reveal className="text-center mt-8">
              <p className="text-lg text-lbl-ink mb-4">Not sure which one fits?</p>
              <Button size="lg" className="group bg-gradient-to-r from-lbl-ink to-lbl-orange hover:from-lbl-orange hover:to-lbl-ink text-white px-8 py-6 text-lg rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => { trackEvent('book_consultation', { location: 'index_services' }); window.open("https://calendly.com/karen-launchbylunch/30min", "_blank"); }}>
                <span className="flex items-center gap-2">Book a Consultation<ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" /></span>
              </Button>
            </Reveal>
          </div>
        </section>

        {/* ═══ TRUSTED BY ═══ */}
        <section className="py-12 md:py-20 bg-white">
          <Reveal className="max-w-6xl mx-auto px-4 sm:px-6">
            <img
              src={trustedByImg}
              alt="Trusted by CIC, Techstars Startup Weekend Boston, KPMG, TEDx, Softheon, Boston Business Journal, Women Applying AI, Williams College, Harvard University, Startup Boston, Adobe, Creative Mornings, MassChallenge, and Building AI Boston"
              className="w-full h-auto mx-auto"
              loading="lazy"
            />
          </Reveal>
        </section>

        {/* Side by side */}
        <section id="see-the-difference" className="py-12 md:py-20 bg-lbl-paper">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal className="text-center max-w-3xl mx-auto mb-8">
              <h2 className="text-3xl md:text-5xl font-bold text-lbl-ink text-balance mb-6">Stop digging. Just ask.</h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">The answer is already in your business. It's spread across your inbox, your docs and a few people's heads.</p>
            </Reveal>
            <Reveal>
              <div className="max-w-xl mx-auto bg-lbl-ink text-white text-lg md:text-xl font-semibold rounded-full px-6 py-4 text-center">“What do I need to know before my 2:00 call?”</div>
              <div className="hidden md:block h-12 relative mx-auto w-1/2" aria-hidden="true">
                <div className="absolute left-1/2 top-0 h-6 border-l border-gray-300" />
                <div className="absolute left-0 right-0 top-6 h-6 border-t border-l border-r border-gray-300" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 md:mt-0">
                <article className="bg-lbl-paper border border-gray-200 rounded-3xl p-6 md:p-8 flex flex-col">
                  <h3 className="text-xl font-bold text-lbl-ink mb-5">Digging through email and docs</h3>
                  <div className="divide-y divide-gray-200">
                    {[
                      { icon: Mail, text: "Search your inbox for the last thread" },
                      { icon: FileText, text: "Open three docs to find the right version" },
                      { icon: Calendar, text: "Check the invite to see who's coming" },
                      { icon: MessageCircle, text: "Ask a coworker what was said last time" },
                    ].map(({ icon: Icon, text }) => <div key={text} className="flex items-start gap-3 py-4 text-lg text-gray-500"><Icon className="w-5 h-5 shrink-0 mt-1" aria-hidden="true" /><span>{text}</span></div>)}
                  </div>
                  <p className="text-lg text-gray-600 font-bold mt-auto pt-6">And your 2:00 starts in five minutes.</p>
                </article>
                <article className="bg-white border border-lbl-orange rounded-3xl p-6 md:p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-lbl-ink mb-5">Claude with your company brain</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">“Your 2:00 is with Dana from the bakery account. They approved the spring order on Tuesday, but the signed form hasn't come back. Last call, they asked about weekly delivery, so have that price ready. Want me to draft a short agenda?”</p>
                  <ul className="space-y-4">
                    {["Checks your calendar, email and notes for you", "Remembers what this client asked for", "Gives your whole team the same starting point"].map((point) => <li key={point} className="flex items-start gap-3 text-lg text-gray-700"><Check className="w-5 h-5 text-lbl-orange shrink-0 mt-1" aria-hidden="true" /><span>{point}</span></li>)}
                  </ul>
                </article>
              </div>
              <div className="text-center mt-6">
                <p className="text-sm text-gray-600 mb-3">This is an example. The people and companies are made up.</p>
                <Link to="/company-brain" className="inline-flex items-center min-h-11 text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange">See how a company brain works</Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* The Engine proof */}
        <section className="py-12 md:py-20 bg-white">
          <Reveal className="max-w-4xl mx-auto px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lbl-orange text-center mb-4">What it looks like when it works</p>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-center mb-6 text-balance text-lbl-ink">
              One team got back about 1,500 hours a year.
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-4">The Engine has 37 people. They were already using AI, each in their own way. We built one shared company brain and a set of automations, then taught the whole staff how to use them. One team, The Builder Platform, went from supporting 9 NSF Engines to 21 without adding anyone.</p>
            <p className="text-sm text-gray-600 mb-8">Figures reported by The Builder Platform team.</p>
            <div className="bg-lbl-paper rounded-3xl p-7 md:p-10 mb-7 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_220px] gap-8 md:gap-10 items-center">
              <blockquote className="text-2xl md:text-3xl text-lbl-ink leading-relaxed">“Launch by Lunch built something that fits our existing tool stack and the requirements of how we do our work every day. And that made the investment worth it.”</blockquote>
              <div className="text-center md:text-left">
                <img src="/case-studies/engine/katherine-otway.jpg" alt="Katherine Otway" width={220} height={220} loading="lazy" className="w-[120px] h-[120px] md:w-[220px] md:h-[220px] max-w-[240px] rounded-2xl object-cover mx-auto mb-4" />
                <p className="text-lg font-semibold text-lbl-ink">Katherine Otway, Chief Marketing Officer, The Engine</p>
              </div>
            </div>
            <Link to="/case-studies/engine" className="text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange" onClick={() => trackEvent('case_study_click', { location: 'index' })}>Read the full story</Link>
          </Reveal>
        </section>

        {/* ═══ CONTACT CTA ═══ */}
        <section className="py-12 md:py-20 bg-lbl-paper">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-lbl-orange mb-6">
                <MessageCircle className="h-6 w-6" />
                <span className="text-sm font-semibold uppercase tracking-wide">Talk to Us</span>
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance text-lbl-ink">
                Want to see what this could look like for your team?
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed">
                Every team is different. Tell us what you're working on and we'll help you find the right starting point.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-10">
                <div className="text-center">
                  <img
                    src="/lovable-uploads/karen-kelly.jpg"
                    alt="Karen Kelly, Founder and CEO of Launch by Lunch"
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mx-auto mb-3 shadow-lg border-4 border-white"
                  />
                  <h3 className="text-lg font-bold text-lbl-ink">Karen Kelly</h3>
                  <p className="text-lbl-orange font-semibold">Founder, CEO</p>
                </div>
                <div className="text-center">
                  <img
                    src="/lovable-uploads/ariel-galipeau-final.png"
                    alt="Ariel Galipeau, Director of AI Programs at Launch by Lunch"
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mx-auto mb-3 shadow-lg border-4 border-white"
                  />
                  <h3 className="text-lg font-bold text-lbl-ink">Ariel Galipeau</h3>
                  <p className="text-lbl-orange font-semibold">Director of AI Programs</p>
                </div>
              </div>
              <Button size="lg" asChild className="group bg-gradient-to-r from-lbl-ink to-lbl-orange hover:from-lbl-ink/90 hover:to-lbl-orange/90 text-white px-8 py-6 text-lg rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
                <a href="https://calendly.com/karen-launchbylunch/30min" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location: 'index_contact' })}>
                  <span className="flex items-center gap-2">Book a Consultation<ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" /></span>
                </a>
              </Button>
              <div className="mt-4"><Link to="/contact" className="inline-flex items-center min-h-11 text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange">Or send us a message</Link></div>
            </Reveal>
          </div>
        </section>

        {/* ═══ LBL DIFFERENCE - AI TASK LIST ═══ */}
        <section className="py-12 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
              {/* Left copy */}
              <Reveal>
                <div>
                  <span className="inline-block bg-lbl-orange text-white text-sm font-bold px-5 py-2 rounded-full mb-6">
                    The LBL difference
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5 text-balance text-lbl-ink">
                    AI isn't coming for<br />your team.
                    <br />It's coming for their<br />to-do list.
                  </h2>
                  <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                    The repetitive work. The stuff that eats hours without making you any money. That's what we help your team hand off, so they can get back to the work only they can do.
                  </p>
                </div>
              </Reveal>

              {/* Right task list */}
              <Reveal delay={0.15}>
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">
                    Your team's week, reimagined
                  </p>
                  <div className="space-y-4">
                    {aiTasks.map((task, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-3 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            task.ai
                              ? "bg-lbl-orange/10"
                              : "bg-green-100"
                          }`}>
                            {task.ai ? (
                              <Zap className="h-4 w-4 text-lbl-orange" />
                            ) : (
                              <Check className="h-4 w-4 text-green-600" />
                            )}
                          </div>
                          <span className={`text-base font-medium ${
                            task.ai ? "text-muted-foreground line-through" : "text-foreground"
                          }`}>
                            {task.label}
                          </span>
                        </div>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          task.ai
                            ? "bg-lbl-orange/10 text-lbl-orange"
                            : "bg-lbl-ink/10 text-lbl-ink"
                        }`}>
                          {task.ai ? "AI handles it" : "Your team"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal className="text-center mt-8">
              <p className="text-lg text-gray-600"><strong className="text-lbl-orange">65%</strong> of employees at organizations that have brought in AI say it has helped their productivity.</p>
              <a href="https://www.gallup.com/699797/indicator-artificial-intelligence.aspx" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-sm text-gray-600 underline hover:text-lbl-orange">Source: Gallup, May 2026</a>
            </Reveal>
          </div>
        </section>


        {/* ── ROI Calculator section ── */}
        <section className="py-12 md:py-20 bg-lbl-paper">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--lbl-eggplant)] to-[var(--lbl-orange)] p-6 sm:p-10 md:p-12">
              <div className="absolute top-0 right-0 w-56 h-56 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
              <div className="relative max-w-2xl">
                <div className="eyebrow text-white/80 mb-3">ROI CALCULATOR</div>
                <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.05] tracking-[-0.02em] text-white mb-4 text-balance">
                  Not sure AI is worth the money?
                </h2>
                <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-6">
                  Try our ROI calculator and see what AI automation could save your business in hours and dollars before you spend anything.
                </p>
                <a
                  href="https://roicalculator.launchbylunch.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('roi_calculator_click', { location: 'index' })}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--lbl-eggplant)] font-semibold text-base rounded-full hover:bg-white/90 transition-colors duration-200 group"
                >
                  Try our ROI calculator
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CULTURE CHANGE ═══ */}
        <section className="py-12 md:py-20 bg-lbl-ink text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
              {/* Left copy */}
              <Reveal>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-lbl-orange mb-4">
                    What nobody else is saying
                  </p>
                  <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6 text-balance text-white">
                    This is culture change. We treat it that way.
                  </h2>
                  <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
                    A new tool won't do it. A one-day training won't either. What sticks is a change in how your team works: the habits they build, the confidence they gain, and a way of using AI that feels like theirs.
                  </p>
                </div>
              </Reveal>

              {/* Right icon bullets */}
              <Reveal delay={0.15}>
                <div className="space-y-8">
                  {culturePoints.map((point, i) => {
                    const Icon = point.icon;
                    return (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                          <Icon className="h-6 w-6 text-lbl-orange" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">{point.title}</h3>
                          <p className="text-lg text-white/70 leading-relaxed">{point.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
            <Reveal className="text-center mt-10"><p className="text-2xl md:text-3xl font-bold text-white">Nobody got replaced. Everybody got better.</p></Reveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-12 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center text-balance text-lbl-ink">
                Here's how it works.
              </h2>
            </Reveal>
            <Reveal className="rounded-3xl bg-lbl-paper border border-gray-200 p-6 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-5">
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <article key={step.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 lg:flex lg:flex-col lg:items-center lg:text-center">
                      {i < steps.length - 1 && <div aria-hidden="true" className="absolute left-5 top-10 -bottom-8 border-l-2 border-dotted border-lbl-ink/20 lg:left-1/2 lg:top-5 lg:bottom-auto lg:h-0 lg:w-[calc(100%+1.25rem)] lg:border-l-0 lg:border-t-2" />}
                      <div className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-white border border-lbl-ink/15 flex items-center justify-center text-lbl-ink"><Icon className="w-5 h-5" aria-hidden="true" /></div>
                      <div className="min-w-0"><h3 className="text-lg lg:text-xl font-bold text-lbl-ink mb-2">{step.title}</h3>
                      <p className="text-base text-muted-foreground leading-relaxed">{step.desc}</p></div>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-12 md:py-20 bg-lbl-paper">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 md:gap-12 items-start">
            <Reveal className="text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-lbl-ink">
                AI for small business, answered
              </h2>
            </Reveal>
            <Reveal>
              <div className="space-y-3">
                {indexQuestions.map((item) => (
                  <details key={item.q} className="group bg-white rounded-lg shadow-sm border border-gray-100">
                    <summary className="flex items-center justify-between gap-4 min-h-14 p-5 md:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lbl-ink font-semibold text-xl md:text-2xl">{item.q}</h3>
                      <ChevronDown className="h-5 w-5 shrink-0 text-lbl-ink transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="px-5 pb-5 md:px-6 md:pb-6">
                      <p className="text-muted-foreground text-lg leading-relaxed">{item.a}</p>
                      {item.link && <Link to={item.link.href} className="inline-block mt-4 text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange">{item.link.label}</Link>}
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>


        {/* ═══ FINAL CTA ═══ */}
        <section className="py-12 md:py-20 bg-white">
          <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-lbl-ink">
              Most AI rollouts fail because nobody brought the people along.
            </h2>
            <p className="text-xl md:text-2xl font-semibold text-lbl-orange mb-8">
              We start there.
            </p>
            <Button
              size="lg"
              className="bg-lbl-orange hover:bg-lbl-orange/90 text-white px-10 py-4 text-lg rounded-full font-bold transition-all duration-300 shadow-xl hover:scale-105 group"
              onClick={() => {
                trackEvent('book_consultation', { location: 'index' });
                window.open("https://calendly.com/karen-launchbylunch/30min", "_blank");
              }}
            >
              <span className="flex items-center gap-3">
                Book a Consultation
                <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>
            <p className="text-muted-foreground mt-4 text-sm">{"\n"}</p>
          </Reveal>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Index;
