
import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, DollarSign, CalendarDays, Mail, ListChecks, Megaphone, MessageCircle, Sparkles, Users, Brain, TrendingUp, Handshake, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";

const APPLY_URL = "https://docs.google.com/forms/d/e/1FAIpQLScenkJA_uTh6UJ0wWRZJ0APDR-bjJtJ93W6aFfsD9K-jSOLjw/viewform";

const useInView = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

const OpsMarketingCoordinator = () => {
  return (
    <>
      <Helmet>
        <title>Operations &amp; Marketing Coordinator (Part-Time) | Launch by Lunch</title>
        <meta name="description" content="Part-time operations and marketing role at Launch by Lunch, a Greater Boston AI training and consulting team." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Hero */}
      <section className="relative py-20 md:py-24 flex items-center justify-center overflow-hidden bg-lbl-ink">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-lbl-orange/25 blur-[120px] motion-safe:animate-[pulse_6s_ease-in-out_infinite]" />
          <div className="absolute top-0 left-1/3 w-[300px] h-[300px] rounded-full bg-lbl-gold/10 blur-[100px]" />
          <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-lbl-lilac/20 blur-[100px] motion-safe:animate-[pulse_8s_ease-in-out_infinite_1s]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-lbl-magenta/15" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-lbl-lilac/10" />
        </div>

        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="animate-fade-in" style={{ animationDuration: "0.6s" }}>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white text-base font-semibold px-5 py-2 rounded-full mb-8 border border-white/20">
              <Sparkles className="h-4 w-4 text-lbl-gold" />
              NOW HIRING: PART-TIME
            </span>
          </div>

          <h1 className="animate-fade-in text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight" style={{ animationDuration: "0.8s", animationDelay: "0.15s", animationFillMode: "both" }}>
            Keep Us Running.<br />
            <span className="bg-grad-coordinator-ombre bg-clip-text text-transparent">Help Us Grow.</span><br />
            Learn AI From the Inside.
          </h1>

          <p className="animate-fade-in text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed" style={{ animationDuration: "0.8s", animationDelay: "0.3s", animationFillMode: "both" }}>
            We're a women-owned business in Greater Boston  helping small businesses save and scale with AI. We're looking for an organized, people-first coordinator to keep things running smoothly behind the scenes so our founders can stay focused on our clients.
          </p>

          <div className="animate-fade-in" style={{ animationDuration: "0.8s", animationDelay: "0.45s", animationFillMode: "both" }}>
              <Button asChild size="lg" className="group bg-grad-coordinator-ombre text-lbl-ink text-xl font-bold px-10 py-7 rounded-full shadow-xl shadow-lbl-orange/20 hover:shadow-lbl-magenta/40 transition-all duration-500 hover:scale-105 hover:brightness-110">
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                Apply for This Role
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
            <p className="text-lg text-white/70 max-w-2xl mx-auto mt-6 leading-relaxed">
              This role is great for a new grad. It offers flexibility, part-time, up to 20 hours a week, starting January 2027. Based in Greater Boston, mostly remote with some in-person workshops and events.
            </p>
          </div>
        </div>
      </section>

      {/* Role at a Glance */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-lbl-orange-scale-50 via-lbl-magenta-scale-50 to-eggplant-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink text-center mb-10">Role at a Glance</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: "Up to 20 hrs/week", desc: "Flexible, part-time" },
              { icon: MapPin, title: "Greater Boston", desc: "Mostly remote, some in-person" },
              { icon: DollarSign, title: "$15/hour", desc: "To start" },
              { icon: CalendarDays, title: "January 2027", desc: "Start date" },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 100}>
                <Card className="h-full bg-card border-lbl-magenta/20 shadow-sm text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <Icon className={`h-7 w-7 ${["text-lbl-orange-scale-600", "text-lbl-magenta-scale-600", "text-eggplant-500", "text-lbl-orange-scale-600"][i]} mx-auto mb-4`} aria-hidden="true" />
                    <h3 className="text-xl font-bold text-lbl-ink mb-2">{title}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">{desc}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Do */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-lbl-gold/10 via-lbl-paper to-lbl-magenta-scale-50 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-4">What You'll Do</h2>
            <p className="text-xl text-gray-500 text-center mb-14 max-w-lg mx-auto">Be the glue that holds the day-to-day together.</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Mail, title: "Inbox & Scheduling", desc: "Triage the inbox, book meetings, and handle scheduling with a personal touch. You'll often be the first voice our clients hear.", color: "from-lbl-eggplant to-lbl-magenta-scale-600" },
              { icon: ListChecks, title: "CRM & Follow-Through", desc: "Keep our CRM current and make sure nothing falls through the cracks.", color: "from-lbl-orange-scale-600 to-lbl-magenta-scale-600" },
              { icon: CalendarDays, title: "Workshop & Event Logistics", desc: "Coordinate the details for our workshops and events so every session runs smoothly.", color: "from-lbl-eggplant to-lbl-magenta-scale-600" },
              { icon: Megaphone, title: "Marketing & Social", desc: "Help us turn our ideas, stories, and case studies into engaging content for our ideal customers: small business owners. Bring our brand to life, connect with our audience, and grow our social channels.", color: "from-lbl-orange-scale-600 to-lbl-magenta-scale-600" },
            ].map(({ icon: Icon, title, desc, color }, i) => (
              <AnimatedSection key={title} delay={i * 150}>
                <Card className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 bg-white overflow-hidden h-full hover:-translate-y-2">
                  <div className="h-1.5 bg-grad-coordinator-ombre" />
                  <CardContent className="p-8 pt-7">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-lbl-ink mb-3">{title}</h3>
                    <p className="text-xl text-gray-600 leading-relaxed">{desc}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Who We're Looking For */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-lbl-ink text-center mb-4">Who We're Looking For</h2>
            <p className="text-xl text-gray-500 text-center mb-14 max-w-lg mx-auto">Execution matters more than ideas.</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: ListChecks, title: "Organized Self-Starter", desc: "You follow through without being chased and own it when something slips." },
              { icon: Megaphone, title: "Social Media Experience", desc: "You've managed social media, created engaging content, and helped a channel grow. You understand how to connect with an audience." },
              { icon: MessageCircle, title: "Client-Facing Experience", desc: "You've worked directly with clients in real-world roles. You're a clear communicator who makes people feel heard and well supported." },
              { icon: Users, title: "Camera-On Connection", desc: "You're the person who would always rather leave your Zoom camera on than off. You enjoy showing up, connecting, and being part of the conversation." },
              { icon: Sparkles, title: "Curious About AI", desc: "You already use tools like Claude, or you're excited to learn. We'll teach you how we work." },
              { icon: Handshake, title: "Team Player", desc: "You say 'we,' not 'me.' Trust and generosity matter here." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 100}>
                <div className="group relative flex flex-col sm:flex-row gap-5 p-7 rounded-2xl border border-lbl-magenta/15 bg-card hover:border-lbl-magenta/40 hover:shadow-xl transition-all duration-500 h-full">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-lbl-magenta/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-lbl-gold/20 via-lbl-orange/10 to-lbl-magenta/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className={`h-6 w-6 ${["text-lbl-orange-scale-600", "text-lbl-magenta-scale-600", "text-eggplant-500"][i % 3]}`} />
                  </div>
                  <div className="relative">
                    <h3 className="font-bold text-lbl-ink text-2xl mb-2">{title}</h3>
                    <p className="text-xl text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-20 md:py-24 bg-lbl-ink relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-lbl-magenta/20 blur-[120px] motion-safe:animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-lbl-orange/20 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">What You Get</h2>
            <p className="text-xl text-white/60 text-center mb-14 max-w-lg mx-auto">Real experience on a growing AI team.</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 auto-rows-fr gap-6" data-testid="coordinator-benefits">
            {[
              { icon: Brain, title: "Hands-On AI Training", desc: "Learn our company brain, brand kit, and workflows with hands-on training in Claude and Claude Code." },
              { icon: Clock, title: "Flexible Schedule", desc: "Up to 20 hours a week that fit around your life." },
              { icon: TrendingUp, title: "Real Ownership", desc: "Your work directly shapes how we show up and how we grow in 2027." },
              { icon: Handshake, title: "A Supportive Team", desc: "A judgment-free team that teaches, shares, and celebrates wins together." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 100} className="h-full">
                <div className="group h-full flex flex-col sm:flex-row gap-5 p-7 rounded-2xl bg-primary-foreground/[0.07] border border-lbl-magenta/25 backdrop-blur-sm hover:bg-primary-foreground/[0.12] hover:border-lbl-magenta/50 transition-all duration-500">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-grad-coordinator-ombre flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-lbl-ink" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-2xl mb-2">{title}</h3>
                    <p className="text-xl text-white/60 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-lbl-ink">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-lbl-ink via-lbl-eggplant to-lbl-orange-scale-700" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-grad-coordinator-ombre opacity-20 blur-[150px]" />
        </div>

        <AnimatedSection>
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Sound Like You?</h2>
            <p className="text-xl text-white/70 mb-12 max-w-xl mx-auto">
              Fill out a short application and share a link to something you've built. We'll review and get back to you soon.
            </p>
              <Button asChild size="lg" className="group bg-white text-lbl-ink hover:bg-white/95 text-xl px-12 py-7 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.25)] transition-all duration-500 hover:scale-105 font-bold">
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </>
  );
};

export default OpsMarketingCoordinator;
