import { useRef, useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Check, Target, Sprout, Handshake, MessageCircle, Brain, Users, Sparkles, ClipboardList, Workflow, RefreshCw, Presentation } from "lucide-react";
import { motion, useInView, useAnimation } from "framer-motion";
import Footer from "@/components/Footer";
import trustedByImg from "@/assets/trusted-by.png";
import { indexQuestions } from "@/lib/structured-data";
import { trackEvent } from "@/lib/analytics";

/* ── Scroll-triggered wrapper ── */
const Reveal = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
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
  { num: "01", title: "Leadership Coaching & Messaging", desc: "Help executives communicate the 'why' so AI feels like an upgrade, not a threat." },
  { num: "02", title: "Tool and Process Audit", desc: "Helps us understand how you work and what subscriptions you can drop." },
  { num: "03", title: "Custom Build & Adoption Roadmap", desc: "A phased plan built around your team's pace, starting with quick wins." },
  { num: "04", title: "Hands-On Team Training", desc: "Role-specific workshops that meet every person where they are. No one gets left behind." },
  { num: "05", title: "Measure, Iterate & Sustain", desc: "Ongoing check-ins to track what's landing and where to go next." },
];

const homeServices = [
  {
    title: "Company Brain", icon: Brain,
    desc: "One shared place, built in Claude, that knows your people, your tools and how you work. Some teams call it a company knowledge base. Everyone works from the same information instead of hunting for it.",
    links: [{ label: "See how a company brain works", href: "/company-brain" }],
  },
  {
    title: "Team Training", icon: Users,
    desc: "Hands-on Claude training for your whole team, using your real work. We come to you or teach online. In Massachusetts, a state grant may reimburse part or all of the cost.",
    links: [{ label: "See Claude training", href: "/claude-code" }, { label: "See how the training grant works", href: "/comm-corp-express-ai-training-in-ma" }],
  },
  {
    title: "AI Chief of Staff", icon: Sparkles,
    desc: "Your own AI Chief of Staff, built for you in Claude. It pulls your calendar, email, notes and CRM into one daily briefing, so you start the day knowing what matters.",
    links: [{ label: "See what's included", href: "/services#chief-of-staff" }],
  },
  {
    title: "AI Assessment", icon: ClipboardList,
    desc: "We look at how your company works, then give you one plan: where AI is worth the money, and where it isn't.",
    links: [{ label: "See how the audit works", href: "/ai-consultant-small-business-boston" }],
  },
  {
    title: "Dashboards and Automations", icon: Workflow,
    desc: "Your numbers in one place, and the repetitive steps between your tools handled for you.",
    links: [{ label: "See a sample dashboard", href: "/dashboard" }],
  },
  {
    title: "Monthly Support", icon: RefreshCw,
    desc: "Ongoing help after we build, so your team keeps going as AI changes.",
    links: [{ label: "See what support covers", href: "/services#monthly-support" }],
  },
  {
    title: "Public Workshops", icon: Presentation,
    desc: "Claude 101 and 201 in downtown Boston. Bring your laptop and your to-do list.",
    links: [{ label: "See dates", href: "https://luma.com/launchbylunch" }],
  },
];

const HomeServiceCard = ({ card, compact = false }: { card: typeof homeServices[number]; compact?: boolean }) => {
  const Icon = card.icon;
  const linkStyle = "text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange";
  return (
    <article className={`flex flex-col h-full rounded-2xl overflow-hidden border border-lbl-ink/10 ${compact ? "bg-white/80" : "bg-white shadow-md"}`}>
      <div className="h-1 bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange" aria-hidden="true" />
      <div className={`flex flex-col flex-1 ${compact ? "p-6" : "p-7 md:p-8"}`}>
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-lbl-ink via-lbl-magenta to-lbl-orange text-white flex items-center justify-center mb-5">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-bold text-lbl-ink mb-4">{card.title}</h3>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">{card.desc}</p>
        <div className="mt-auto flex flex-col items-start gap-3">
          {card.links.map((link) => link.href.startsWith("https://") ? (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkStyle}
              onClick={() => trackEvent('event_registration_click', { location: 'index_services' })}>
              {link.label}
            </a>
          ) : (
            <Link key={link.href} to={link.href} className={linkStyle}>{link.label}</Link>
          ))}
        </div>
      </div>
    </article>
  );
};

/* Page */
const Index = () => {
  return (
    <>

      <div className="min-h-screen flex flex-col bg-white">

        {/* ═══ HERO ═══ */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-lbl-paper via-white to-orange-50" />
          <motion.div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-lbl-ink/5 blur-3xl"
            animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-lbl-orange/5 blur-3xl"
            animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
              <div className="flex flex-col gap-6 w-full order-2 md:order-1">
                <div className="min-h-[156px] md:min-h-[192px] flex flex-col justify-center gap-4">
                  <motion.span
                    className="inline-flex items-center self-start px-4 py-1.5 rounded-full bg-lbl-orange/10 border border-lbl-orange/30 text-lbl-orange text-sm md:text-base font-semibold tracking-wider uppercase"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    AI Automation for Small Business
                  </motion.span>
                  <motion.h1
                    className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent leading-[1.1]">
                      Same Team.<br /><span className="whitespace-nowrap">New Superpowers.</span>
                    </span>
                  </motion.h1>
                </div>
                <motion.div
                  className="h-[3px] w-24 rounded-full bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                  style={{ transformOrigin: "left" }}
                />
                <div className="min-h-[72px] flex items-center">
                  <motion.p
                    className="text-xl md:text-2xl lg:text-3xl text-lbl-ink max-w-xl leading-snug font-semibold"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  >
                    Helping small businesses save and scale with AI.
                  </motion.p>
                </div>

                <p className="text-lg md:text-xl font-normal text-gray-700 max-w-xl leading-relaxed">
                  We train your team and build AI workflows with Claude, for small and mid-size businesses in Massachusetts, Rhode Island, Connecticut and New Hampshire.
                </p>

                <motion.div
                  className="mt-6 inline-flex items-center justify-center gap-3 px-4 py-2.5 rounded-full bg-background border border-lbl-lilac/40 shadow-sm transition-colors duration-300 hover:border-lbl-orange/40"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                >
                  <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-lbl-ink/70">
                    Proudly certified
                  </span>
                  <div className="h-4 w-px bg-lbl-lilac/50" />
                  <img
                    src="/lovable-uploads/claude-partner-network.png"
                    alt="Claude Partner Network logo"
                    className="h-10 md:h-12 w-auto"
                    loading="lazy"
                  />
                </motion.div>
              </div>


              <motion.div
                className="flex flex-col items-center justify-center gap-6 w-full order-1 md:order-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                <img
                  src="/lovable-uploads/8f3eba1c-0f11-4411-9774-5671f6239bf2.png"
                  alt="Launch by Lunch Logo"
                  className="h-[148px] md:h-[184px] w-auto mb-2"
                />

                <Button
                  size="lg"
                  className="group w-full max-w-sm bg-gradient-to-r from-lbl-ink to-lbl-orange hover:from-lbl-orange hover:to-lbl-ink text-white px-8 py-6 text-lg rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => { trackEvent('book_consultation', { location: 'index_hero' }); window.open("https://calendly.com/karen-launchbylunch/30min", "_blank"); }}
                >
                  <span className="flex items-center gap-2">
                    Book a Consultation
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full max-w-sm px-8 py-6 text-lg border-lbl-orange text-lbl-orange hover:bg-lbl-orange hover:text-white rounded-full font-medium transition-all duration-300"
                  asChild
                >
                  <Link to="/services">See What We Do</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ TRUSTED BY ═══ */}
        <section className="py-12 md:py-16 bg-white">
          <Reveal className="max-w-6xl mx-auto px-4 sm:px-6">
            <img
              src={trustedByImg}
              alt="Trusted by CIC, Techstars Startup Weekend Boston, KPMG, TEDx, Softheon, Boston Business Journal, Women Applying AI, Williams College, Harvard University, Startup Boston, Adobe, Creative Mornings, MassChallenge, and Building AI Boston"
              className="w-full h-auto mx-auto"
              loading="lazy"
            />
          </Reveal>
        </section>

        {/* What we do */}
        <section id="what-we-do" className="py-16 md:py-24 bg-lbl-paper">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal className="text-center mb-12">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-lbl-orange mb-4">What we do</p>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">AI training and workflows, built around your team.</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {homeServices.slice(0, 3).map((card, i) => (
                <Reveal key={card.title} delay={i * 0.1}><HomeServiceCard card={card} /></Reveal>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {homeServices.slice(3).map((card, i) => (
                <Reveal key={card.title} delay={i * 0.1}><HomeServiceCard card={card} compact /></Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* The Engine proof */}
        <section className="py-16 md:py-24 bg-white">
          <Reveal className="max-w-4xl mx-auto px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lbl-orange text-center mb-4">What it looks like when it works</p>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-center mb-6">
              <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">One team got back about 1,500 hours a year.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-4">The Engine has 37 people. They were already using AI, each in their own way. We built one shared company brain and a set of automations, then taught the whole staff how to use them. One team, The Builder Platform, went from supporting 9 NSF Engines to 21 without adding anyone.</p>
            <p className="text-sm text-gray-600 mb-8">Figures reported by The Builder Platform team.</p>
            <blockquote className="bg-lbl-paper rounded-2xl p-7 md:p-10 border border-lbl-ink/10 mb-7">
              <p className="text-xl md:text-2xl text-lbl-ink leading-relaxed mb-6">Launch by Lunch built something that fits our existing tool stack and the requirements of how we do our work every day. And that made the investment worth it.</p>
              <div className="flex items-center gap-4">
                <img src="/case-studies/engine/katherine-otway.jpg" alt="Katherine Otway" width={72} height={72} loading="lazy" className="w-18 h-18 rounded-full object-cover shrink-0" />
                <p className="text-lg font-semibold text-lbl-ink">Katherine Otway, Chief Marketing Officer, The Engine</p>
              </div>
            </blockquote>
            <Link to="/case-studies/engine" className="text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange" onClick={() => trackEvent('case_study_click', { location: 'index' })}>Read the full story</Link>
          </Reveal>
        </section>

        {/* ═══ CONTACT CTA ═══ */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-lbl-orange mb-6">
                <MessageCircle className="h-6 w-6 animate-pulse" />
                <span className="text-sm font-semibold uppercase tracking-wide">Talk to Us</span>
                <MessageCircle className="h-6 w-6 animate-pulse" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">
                  Want to see what this could look like for your team?
                </span>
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
                  <h3 className="text-lg font-bold text-gray-900">Karen Kelly</h3>
                  <p className="text-lbl-orange font-semibold">Founder, CEO</p>
                </div>
                <div className="text-center">
                  <img
                    src="/lovable-uploads/ariel-galipeau-final.png"
                    alt="Ariel Galipeau, Director of AI Programs at Launch by Lunch"
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mx-auto mb-3 shadow-lg border-4 border-white"
                  />
                  <h3 className="text-lg font-bold text-gray-900">Ariel Galipeau</h3>
                  <p className="text-lbl-orange font-semibold">Director of AI Programs</p>
                </div>
              </div>
              <Link to="/contact">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-lbl-ink to-lbl-orange hover:from-lbl-ink/90 hover:to-lbl-orange/90 text-white px-8 py-6 text-lg rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span className="flex items-center gap-2">
                    Contact Us
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ═══ STATS - THE REAL COST ═══ */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-lbl-orange text-center mb-4">
                The real cost of the status quo
              </p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center leading-tight">
                <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">How your business is probably working right now.</span>
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground text-center max-w-3xl mx-auto mb-16 leading-relaxed">
                Information lives in emails, docs, Slack and people's heads. Work gets duplicated, dropped or delayed. Nobody has a clear view of what's actually happening.
              </p>
            </Reveal>

            <Reveal className="max-w-2xl mx-auto">
              <div className="bg-lbl-paper rounded-3xl p-8 md:p-10 text-center border border-lbl-ink/10">
                <p className="text-5xl md:text-6xl font-bold text-lbl-orange mb-4">65%</p>
                <p className="text-lg text-gray-600 leading-relaxed mb-5">of employees at organizations that have brought in AI say it has helped their productivity.</p>
                <a href="https://www.gallup.com/699797/indicator-artificial-intelligence.aspx" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 underline hover:text-lbl-orange">Source: Gallup, May 2026</a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═══ LBL DIFFERENCE - AI TASK LIST ═══ */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
              {/* Left copy */}
              <Reveal>
                <div>
                  <span className="inline-block bg-lbl-orange text-white text-sm font-bold px-5 py-2 rounded-full mb-6">
                    The LBL difference
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
                    <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">AI isn't coming for<br />your team.</span>
                  </h2>
                  <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                    <span className="bg-gradient-to-r from-lbl-orange via-lbl-magenta to-lbl-ink bg-clip-text text-transparent">It's coming for their<br />to-do list.</span>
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
        <section className="py-16 md:py-24 bg-lbl-ink text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
              {/* Left copy */}
              <Reveal>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-lbl-orange mb-4">
                    What nobody else is saying
                  </p>
                  <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                    <span className="bg-gradient-to-r from-white via-lbl-orange to-white bg-clip-text text-transparent">This is culture change. We treat it that way.</span>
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
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-16 md:py-24 bg-gradient-to-b from-white via-lbl-paper/40 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center">
                <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">Here's how it works.</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              {steps.map((step, i) => (
                <Reveal key={step.num} delay={i * 0.1}>
                  <article className="bg-white rounded-2xl p-6 border border-border shadow-md h-full">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-lbl-ink via-lbl-magenta to-lbl-orange text-white font-bold flex items-center justify-center mb-5">{step.num}</div>
                    <h3 className="text-xl font-bold text-lbl-ink mb-3">{step.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">{step.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TRANSFORMATION ═══ */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-lbl-ink to-lbl-ink/90 text-white relative overflow-hidden">
          <motion.div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-lbl-orange/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <Reveal className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-lbl-orange to-white bg-clip-text text-transparent">Nobody got replaced. Everybody got better.</span>
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              Your people spend less time on the work that was eating their week. More time on the strategy, the relationships, the things that actually grow your business. That's what AI is supposed to do. That's what we're here to build.
            </p>
          </Reveal>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-orange-50 via-white to-lbl-paper">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">
                  AI for small business, answered
                </span>
              </h2>
            </Reveal>
            <Reveal>
              <div className="space-y-6">
                {indexQuestions.map((item, i) => (
                  <article
                    key={i}
                    className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-8"
                  >
                    <h3 className="text-lbl-ink font-semibold text-xl md:text-2xl mb-3">
                      {item.q}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {item.a}
                    </p>
                    {item.link && <Link to={item.link.href} className="inline-block mt-4 text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange">{item.link.label}</Link>}
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>


        {/* ═══ FINAL CTA ═══ */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-lbl-paper via-white to-orange-50">
          <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-lbl-ink via-lbl-magenta to-lbl-orange bg-clip-text text-transparent">Most AI rollouts fail because nobody brought the people along.</span>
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
                Let's Talk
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
