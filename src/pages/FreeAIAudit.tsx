import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, DollarSign, Users, CalendarDays, Clock, Brain, Layers, MapPin, Heart, Handshake, MessageCircle, ListChecks, TrendingUp, FileText, Scale, GraduationCap, Dna, Megaphone, HeartHandshake, Lightbulb, Landmark, Trophy, Microscope, Building2, HardHat } from "lucide-react";
import Footer from "@/components/Footer";
import { trackEvent } from "@/lib/analytics";
import commCorpLogo from "@/assets/commonwealth-corporation-logo.png.asset.json";
import anthropicLogo from "@/assets/anthropic-wordmark.png.asset.json";
import ccarBadge from "@/assets/claude-certified-architect-badge.png.asset.json";

// Application form link
const APPLY_URL = "https://forms.gle/pSraEzzFMTxJT4ir8";

const useInView = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el === null) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
};

const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out motion-reduce:transition-none ${className}`} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)", transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const ApplyButton = ({ location, children, white = false }: { location: "hero" | "requirements" | "your_why" | "final"; children: React.ReactNode; white?: boolean }) => (
  <Button asChild size="lg" className={white
    ? "group max-w-full h-auto bg-white text-lbl-ink hover:bg-white/95 text-lg sm:text-xl px-6 sm:px-10 py-5 rounded-full shadow-xl transition-all duration-500 hover:scale-105 font-bold whitespace-normal text-center"
    : "group max-w-full h-auto bg-grad-coordinator-ombre text-lbl-ink text-lg sm:text-xl font-bold px-6 sm:px-10 py-5 rounded-full shadow-xl shadow-lbl-orange/20 hover:shadow-lbl-magenta/40 transition-all duration-500 hover:scale-105 hover:brightness-110 whitespace-normal text-center"}>
    <a href={APPLY_URL} {...(APPLY_URL.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={() => trackEvent('ai_audit_apply_click', { location })}>
      {children}<ArrowRight aria-hidden="true" className="ml-2 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  </Button>
);

const FreeAIAudit = () => (
  <>
    <Helmet>
      <title>Apply for a Free AI Audit | Launch by Lunch</title>
      <meta name="description" content="Launch by Lunch is choosing up to three US companies for a free AI audit in January 2027. Apply by December 31." />
      <link rel="canonical" href="https://launchbylunch.co/free-ai-audit" />
      <meta property="og:title" content="Apply for a Free AI Audit | Launch by Lunch" />
      <meta property="og:description" content="Launch by Lunch is choosing up to three US companies for a free AI audit in January 2027. Apply by December 31." />
      <meta property="og:url" content="https://launchbylunch.co/free-ai-audit" />
      <meta property="og:type" content="website" />
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <main>
      <section className="relative py-20 md:py-24 overflow-hidden bg-lbl-ink">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-lbl-orange/25 blur-[120px] motion-safe:animate-[pulse_6s_ease-in-out_infinite]" />
          <div className="absolute top-0 left-1/3 w-[300px] h-[300px] rounded-full bg-lbl-gold/10 blur-[100px]" />
          <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-lbl-lilac/20 blur-[100px] motion-safe:animate-[pulse_8s_ease-in-out_infinite_1s]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-lbl-magenta/15" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white text-base font-semibold px-4 sm:px-5 py-2 rounded-full mb-8 border border-white/20">
              <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-lbl-gold" />NOW ACCEPTING APPLICATIONS
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Start 2027<br /><span className="bg-grad-coordinator-ombre bg-clip-text text-transparent">With a Free</span><br />AI Audit.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">You know AI has to be part of how your company grows. We'll look at how your team works today and show you where to start. We're choosing up to three companies for Q1.</p>
            <ApplyButton location="hero">Apply for a Free AI Audit</ApplyButton>
            <p className="text-lg text-white/70 max-w-2xl mx-auto mt-6 leading-relaxed">Apply by December 31 at 11:59 PM ET. Audits take place in January 2027.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-r from-lbl-orange-scale-50 via-lbl-magenta-scale-50 to-eggplant-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <AnimatedSection><h2 className="text-3xl md:text-4xl font-bold text-lbl-ink text-center mb-10">The Audit at a Glance</h2></AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
            {[
              { icon: DollarSign, title: "Free", desc: "There is no cost to apply or take part" },
              { icon: Users, title: "Up to 3 companies", desc: "Chosen for Q1 2027" },
              { icon: CalendarDays, title: "December 31", desc: "Apply by 11:59 PM ET" },
              { icon: Clock, title: "January 2027", desc: "When the audits take place" },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 100} className="h-full min-w-0">
                <Card className="h-full bg-card border-lbl-magenta/20 shadow-sm text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6"><Icon aria-hidden="true" className="h-7 w-7 text-lbl-orange-scale-600 mx-auto mb-4" /><h3 className="text-xl font-bold text-lbl-ink mb-2">{title}</h3><p className="text-lg text-gray-600 leading-relaxed">{desc}</p></CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-gradient-to-br from-lbl-gold/10 via-lbl-paper to-lbl-magenta-scale-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <AnimatedSection><h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-4">Is This You?</h2><p className="text-xl text-gray-600 text-center mb-14">These are the companies we can help most right now.</p></AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: "You haven't started yet", desc: "You haven't gotten going with AI, and you absolutely know you need to. 2027 is the year your team starts using it." },
              { icon: Layers, title: "Everyone is on a different tool", desc: "That's called shadow AI. Your team has picked its own tools, you know you're wasting money, and you want everybody on the same one." },
              { icon: Sparkles, title: "You want to build on Claude", desc: "You're ready to make Claude part of your AI infrastructure, and you want to set it up well from the beginning." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 150} className="h-full min-w-0">
                <Card className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 bg-white overflow-hidden h-full hover:-translate-y-2"><div className="h-1.5 bg-grad-coordinator-ombre" /><CardContent className="p-7 sm:p-8"><div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-grad-coordinator-ombre mb-6 shadow-lg"><Icon aria-hidden="true" className="h-7 w-7 text-lbl-ink" /></div><h3 className="text-2xl font-bold text-lbl-ink mb-3">{title}</h3><p className="text-xl text-gray-600 leading-relaxed">{desc}</p></CardContent></Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection><h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-4">What You Need to Apply</h2><p className="text-xl text-gray-600 text-center mb-14">You should be able to say yes to all four.</p></AnimatedSection>
          <div className="grid sm:grid-cols-2 gap-6 auto-rows-fr">
            {[
              { icon: Users, title: "At least 10 W-2 employees", desc: "Your company has 10 or more people on payroll." },
              { icon: MapPin, title: "Based in the United States", desc: "You can be located anywhere in the country." },
              { icon: Heart, title: "Conviction about AI", desc: "You believe strongly that AI must be part of your growth plan." },
              { icon: Handshake, title: "Curiosity about working with us", desc: "You want a taste of what the experience of working with our team would be like." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 100} className="h-full min-w-0"><div className="group flex flex-col sm:flex-row gap-5 p-7 rounded-2xl border border-lbl-magenta/15 bg-card hover:border-lbl-magenta/40 hover:shadow-xl transition-all duration-500 h-full"><div className="shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-lbl-gold/20 via-lbl-orange/10 to-lbl-magenta/10 flex items-center justify-center"><Icon aria-hidden="true" className="h-6 w-6 text-lbl-orange-scale-600" /></div><div className="min-w-0"><h3 className="font-bold text-lbl-ink text-2xl mb-2">{title}</h3><p className="text-xl text-gray-600 leading-relaxed">{desc}</p></div></div></AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-12"><ApplyButton location="requirements">Apply for a Free AI Audit</ApplyButton></AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-lbl-ink relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none"><div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-lbl-magenta/20 blur-[120px] motion-safe:animate-pulse" /><div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-lbl-orange/20 blur-[100px]" /></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection><h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">What the Audit Looks Like</h2><p className="text-xl text-white/70 text-center mb-14">We listen before we recommend anything.</p></AnimatedSection>
          <div className="grid sm:grid-cols-2 auto-rows-fr gap-6">
            {[
              { icon: MessageCircle, title: "We get to know your team", desc: "We talk with you about how your company works and where the hours go." },
              { icon: ListChecks, title: "We review your tools", desc: "We look at the tools and workflows you have now, including the AI your team is already using." },
              { icon: TrendingUp, title: "We find the opportunities", desc: "We show you where AI can save you time and money, and we tell you where it isn't worth it." },
              { icon: FileText, title: "You get a clear next step", desc: "You leave with a plain-English summary and recommendations that are yours to keep." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 100} className="h-full min-w-0"><div className="group h-full flex flex-col sm:flex-row gap-5 p-7 rounded-2xl bg-primary-foreground/[0.07] border border-lbl-magenta/25 backdrop-blur-sm hover:bg-primary-foreground/[0.12] hover:border-lbl-magenta/50 transition-all duration-500"><div className="shrink-0 w-14 h-14 rounded-xl bg-grad-coordinator-ombre flex items-center justify-center"><Icon aria-hidden="true" className="h-6 w-6 text-lbl-ink" /></div><div className="min-w-0"><h3 className="font-bold text-white text-2xl mb-2">{title}</h3><p className="text-xl text-white/70 leading-relaxed">{desc}</p></div></div></AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-br from-lbl-gold/10 via-lbl-paper to-lbl-lilac/20">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-80 h-80 rounded-full bg-lbl-orange/10 blur-[100px]" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-lbl-magenta/10 blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-5">Industries We've Worked With</h2>
            <div aria-hidden="true" className="h-1.5 w-24 rounded-full bg-grad-coordinator-ombre mx-auto mb-12" />
            <ul className="flex flex-wrap justify-center gap-4">
              {[
                { name: "Legal", icon: Scale },
                { name: "Ed Tech", icon: GraduationCap },
                { name: "Biotech", icon: Dna },
                { name: "Marketing", icon: Megaphone },
                { name: "Non-Profit", icon: HeartHandshake },
                { name: "Advertising", icon: Lightbulb },
                { name: "HR & Recruiting", icon: Users },
                { name: "Venture Capital", icon: TrendingUp },
                { name: "Financial Services", icon: Landmark },
                { name: "Professional Sports", icon: Trophy },
                { name: "Research & Development", icon: Microscope },
                { name: "Commercial Real Estate", icon: Building2 },
                { name: "Construction", icon: HardHat },
              ].map(({ name, icon: Icon }) => (
                <li key={name} className="group relative flex items-center gap-4 w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] h-24 px-5 rounded-2xl bg-white/90 border border-lbl-eggplant/10 shadow-sm backdrop-blur-sm overflow-hidden transition-all duration-300 motion-reduce:transition-none motion-safe:hover:-translate-y-1 hover:border-lbl-magenta/30 hover:shadow-xl">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-grad-coordinator-ombre opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-lbl-gold/20 via-lbl-orange/10 to-lbl-magenta/15 text-lbl-eggplant flex items-center justify-center transition-colors duration-300 group-hover:text-lbl-magenta">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <span className="text-lg xl:text-xl font-semibold text-lbl-ink leading-snug">{name}</span>
                </li>
              ))}
            </ul>
            <p className="text-xl text-gray-600 text-center mt-10 leading-relaxed">Don't see your industry? You can still apply. We'd love to learn about it.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-gradient-to-br from-lbl-gold/10 via-lbl-paper to-lbl-magenta-scale-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <AnimatedSection><h2 className="text-4xl md:text-5xl font-bold text-lbl-ink mb-6">Tell Us Your Why</h2><p className="text-xl md:text-2xl text-gray-600 leading-relaxed">We love getting to know companies and the why behind what they do. Share that with us in your application.</p></AnimatedSection>
          <AnimatedSection delay={150}><Card className="bg-white border-lbl-orange/15 rounded-2xl shadow-xl"><CardContent className="p-7 sm:p-10"><h3 className="text-2xl font-bold text-lbl-ink mb-6">A few things we'd love to hear</h3><ul className="list-disc pl-5 space-y-5 text-xl text-gray-600 leading-relaxed"><li>What does your company do, and why does it matter to you?</li><li>How is your team using AI today, even if the answer is not at all?</li><li>What would you do with the time you got back?</li></ul><div className="mt-8"><ApplyButton location="your_why">Share Your Story</ApplyButton></div></CardContent></Card></AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection><h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-4">Our Credentials</h2><p className="text-xl text-gray-600 text-center mb-14">The training, approvals, and certifications behind every engagement.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-none shadow-lg bg-white">
              <CardContent className="p-6 md:p-8">
                <img src="/lovable-uploads/claude-partner-network.png" alt="Claude Partner Network logo" className="h-14 w-auto mb-5" />
                <h3 className="text-xl font-bold text-lbl-ink mb-2">Claude Partner Network</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Launch by Lunch is a Certified member of the Claude Partner Network, Anthropic's program for the trusted firms it relies on to help organizations adopt Claude. Membership is selective: partners are vetted by Anthropic and gain direct access to its training, technical guidance, and product teams.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg bg-white">
              <CardContent className="p-6 md:p-8">
                <img src={anthropicLogo.url} alt="Anthropic" className="h-6 w-auto mb-5" />
                <h3 className="text-xl font-bold text-lbl-ink mb-2">Claude Approved SMB Training</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We are one of the only small business training companies in the US approved by Anthropic. That means we teach from Anthropic's own playbook and receive week to week updates, so your team learns what works with Claude today, not last quarter.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg bg-white">
              <CardContent className="p-6 md:p-8">
                <img src={commCorpLogo.url} alt="Commonwealth Corporation logo" className="h-14 w-auto mb-5" />
                <h3 className="text-xl font-bold text-lbl-ink mb-2">State Approved AI Upskilling</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We partner with the Commonwealth of Massachusetts through Commonwealth Corporation's Workforce Training Fund Express Program. Our AI upskilling curriculum is state approved, so eligible Massachusetts businesses can train their teams with grant funding.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg bg-white">
              <CardContent className="p-6 md:p-8">
                <img src={ccarBadge.url} alt="Claude Certified Architect Foundations badge" className="h-20 w-auto mb-5" />
                <h3 className="text-xl font-bold text-lbl-ink mb-1">12 Claude Certified Architects</h3>
                <p className="text-sm font-semibold text-lbl-orange mb-3">(CCAR-F)</p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Twelve of our builders hold Anthropic's Claude Certified Architect credential. The exam tests deep technical skill, including the Model Context Protocol (MCP), building on the Claude API, agent design, and production-grade integrations. It holds our team to the same engineering standard expected of software developers with a traditional CS degree.
                </p>
              </CardContent>
            </Card>
          </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-gradient-to-br from-lbl-gold/10 via-lbl-paper to-lbl-magenta-scale-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection><p className="text-lg font-semibold tracking-wide text-lbl-orange-scale-600 mb-4 text-center">ABOUT US</p><h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-8">Why We're So Excited About AI</h2><div className="max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed space-y-6 mb-14">
            <p>Launch by Lunch started in 2024 with a simple goal: help non-technical founders build with AI. Since then, we've taught more than 100 workshops to over 4,500 people, and today we train teams and build AI solutions for small businesses.</p>
            <p>We believe AI can support our ability to be more human as leaders, friends, parents, and colleagues. When repetitive work takes up less of the day, people have more time for the work and the relationships that matter to them.</p>
            <p>We exist to build community through AI and ensure that no business is left behind in the greatest evolution of opportunity our economy has ever seen.</p>
          </div></AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection className="h-full"><Card className="h-full bg-white border-none shadow-lg overflow-hidden"><img src="/lovable-uploads/karen-kelly.jpg" alt="Karen Kelly, CEO of Launch by Lunch" className="rounded-2xl shadow-lg w-full aspect-square object-cover object-top md:w-[272px] md:mx-auto md:my-8" /><CardContent className="p-7 sm:p-8"><h3 className="text-2xl font-bold mb-2"><a href="https://www.linkedin.com/in/karen-kelly-daring-greatly/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-lbl-ink to-lbl-orange bg-clip-text text-transparent hover:opacity-80 transition-opacity">Karen Kelly</a></h3><p className="text-lg text-lbl-orange font-semibold mb-4">Founder and CEO, CCAR-F</p><p className="text-lg text-gray-700 leading-relaxed">Karen Kelly is a 3x founder and TEDx speaker helping leaders navigate the future of work in an AI-driven world. Named a Top 100 Voice of the Massachusetts AI Coalition in 2026, Karen founded Launch by Lunch as Boston's first AI community with the goal of enabling non-technical teams with the power of no code solutions. She has worked with dozens of Fortune 1000 organizations, making AI practical and accessible for non-technical executives while emphasizing judgment and communication as leadership advantages.</p></CardContent></Card></AnimatedSection>
            <AnimatedSection delay={150} className="h-full"><Card className="h-full bg-white border-none shadow-lg overflow-hidden"><img src="/lovable-uploads/ariel-galipeau-final.png" alt="Ariel Galipeau, Director of AI Programs at Launch by Lunch" className="rounded-2xl shadow-lg w-full aspect-square object-cover object-top md:w-[272px] md:mx-auto md:my-8" /><CardContent className="p-7 sm:p-8"><h3 className="text-2xl font-bold mb-2"><span className="bg-gradient-to-r from-lbl-orange to-lbl-ink bg-clip-text text-transparent">Ariel Galipeau</span></h3><p className="text-lg text-lbl-orange font-semibold mb-4">Director of AI Programs, CCAR-F</p><p className="text-lg text-gray-700 leading-relaxed">Ariel Galipeau is a Claude Certified Architect and coach who helps founders and teams turn ideas into executable plans, scalable systems, and consistent progress. With a decade inside fast-moving, mission-driven startups, she translates complexity into clear priorities and embeds AI into day-to-day workflows to improve decision-making, reduce friction, and drive real momentum. She has a particular interest in closing the AI adoption gap for women.</p></CardContent></Card></AnimatedSection>
          </div>
          <AnimatedSection className="text-center mt-10"><Link to="/about" className="text-xl font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange transition-colors">Read more about us</Link></AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatedSection><h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-12">Common Questions</h2></AnimatedSection>
          <div className="space-y-5">
            {[
              { title: "What does it cost?", desc: "Nothing. The audit is free, and there is no obligation to work with us afterward." },
              { title: "Do we need any AI experience?", desc: "No. We work with non-technical teams every day, and starting from zero is fine." },
              { title: "How will you choose the companies?", desc: "We'll read every application. We're looking for companies that meet the requirements, believe AI belongs in their growth plan, and tell us about the why behind what they do." },
              { title: "When will we hear back?", desc: "We'll review applications after December 31 and contact the companies we choose in early January." },
            ].map(({ title, desc }) => <AnimatedSection key={title}><Card className="bg-card border-lbl-magenta/15 shadow-sm rounded-2xl"><CardContent className="p-7 sm:p-8"><h3 className="text-2xl font-bold text-lbl-ink mb-3">{title}</h3><p className="text-xl text-gray-600 leading-relaxed">{desc}</p></CardContent></Card></AnimatedSection>)}
          </div>
        </div>
      </section>

      <section id="apply" className="relative py-24 md:py-32 overflow-hidden bg-lbl-ink scroll-mt-24">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none"><div className="absolute inset-0 bg-gradient-to-br from-lbl-ink via-lbl-eggplant to-lbl-orange-scale-700" /><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-grad-coordinator-ombre opacity-20 blur-[150px]" /></div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center"><AnimatedSection><h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Ready to Apply?</h2><p className="text-xl text-white/70 mb-12 leading-relaxed">Tell us about your company by December 31 at 11:59 PM ET. We're choosing up to three companies for a free AI audit in January.</p><ApplyButton location="final" white>Apply Now</ApplyButton></AnimatedSection></div>
      </section>
    </main>
    <Footer />
  </>
);

export default FreeAIAudit;
