import { Fragment } from "react";
import { AlignScene, LearnScene, BuildScene, SpecializeScene, ScaleScene } from "@/components/visuals/StageScenes";
import blueBotImg from "@/assets/blue-bot-chief-of-staff.png";
import mollyPapermaster from "@/assets/molly-papermaster.png.asset.json";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "@/lib/router-compat";
import Footer from "@/components/Footer";
import IntegrationsSection from "@/components/claude-code/IntegrationsSection";
import { trackEvent } from "@/lib/analytics";

const courses = [
  { name: "Assess & Align", who: "For your leaders, before anyone else starts", length: "3 hours", size: "Up to 10 leaders", description: "An honest conversation about where your company stands with AI. An anonymous pulse check shows how ready your people and your company are. Then your leaders work through where AI changes how you compete, and what your team needs to see from them.", takeaway: "One commitment from each leader that the whole team will see." },
  { name: "Claude 101: AI Essentials", who: "For everyone, no experience needed", length: "4 hours", size: "Up to 15 people", description: "Your team learns how Claude works, how to ask it for what they need, and how to check what comes back. Everyone connects their email, calendar and documents in class.", takeaway: "Their first saved skill, and one task they've handed off to Claude." },
  { name: "Claude 201: Build Your Chief of Staff", who: "For people already using Claude", length: "4 hours", size: "Up to 15 people", description: "Each person builds an assistant in Claude that knows their role, their goals and how they work. It pulls their email, calendar and documents into one daily briefing.", takeaway: "A working Chief of Staff, set up on their own laptop." },
  { name: "Claude for Your Department", who: "For one team at a time", length: "From 3 hours", size: "Up to 15 people", description: "Each department learns on its own work. Marketing plans and drafts content. Sales works on outreach and proposals. Customer service writes better replies, faster. HR and operations turn rough notes into clear procedures.", takeaway: "Saved prompts and templates the whole department can use." },
  { name: "Claude 301: Advanced Builders", who: "For the people who build for everyone else", length: "From 3 hours", size: "4 to 8 people", description: "For your strongest users. They learn to run work on a schedule, connect more of your tools, and build skills one team can share with another.", takeaway: "The know-how to build for the whole company and keep it up to date." },
];

const stages = [
  { name: "Align", color: "#6b3a82", ink: "#fff", tint: "#f1e8f8", label: "#6b3a82", background: "#f1e8f8", Scene: AlignScene },
  { name: "Learn", color: "#fc8817", ink: "#2a1748", tint: "#fff1e2", label: "#b45309", background: "linear-gradient(135deg,#fc8817,#ffa84a 60%,#ffc98a)", Scene: LearnScene },
  { name: "Build", color: "#b21f63", ink: "#fff", tint: "#fde8f1", label: "#b21f63", background: "linear-gradient(135deg,#b21f63,#ec4795 60%,#f68bb8)", Scene: BuildScene },
  { name: "Specialize", color: "#9a3412", ink: "#fff", tint: "#ffe9dc", label: "#9a3412", background: "#ffe9dc", Scene: SpecializeScene },
  { name: "Scale", color: "#2a1748", ink: "#fff", tint: "#ebe5f2", label: "#2a1748", background: "linear-gradient(160deg,#1c0f33,#2a1748 55%,#421f52)", Scene: ScaleScene },
];

const questions = [
  { question: "What does AI training for employees cover?", answer: "It starts with the basics: how Claude works, how to ask it for what you need, and how to check what comes back. From there, people build their own assistant, and each department practices on its own work." },
  { question: "What does it cost?", answer: "Team training starts at $5,000. The total depends on which courses you choose and how many people take them. You'll know the price before any work starts." },
  { question: "Which course should we start with?", answer: "If your leaders haven't agreed on how the company will use AI, start with Assess & Align. If they have, start with Claude 101." },
  { question: "Do you come to us?", answer: "Yes. We work with teams across Massachusetts, Rhode Island, Connecticut and New Hampshire, in person or online." },
  { question: "Does our team need any tech experience?", answer: "No. Claude 101 is built for people who are new to AI." },
  { question: "What does everyone need?", answer: "A laptop with the Claude desktop app installed and a paid Claude plan. Sharing skills across the company takes a Claude Team or Enterprise plan, and we'll help you choose." },
];

const ConsultationButton = ({ location }: { location: string }) => (
  <Button asChild size="lg" className="bg-lbl-orange hover:bg-lbl-orange/90 text-white px-7 sm:px-10 py-4 text-lg rounded-full font-bold transition-all duration-300 shadow-xl hover:scale-105 group">
    <a href="https://calendly.com/karen-launchbylunch/30min" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location })}>
      <span className="flex items-center gap-3">Book a Consultation<ArrowRight className="h-5 w-5 shrink-0 group-hover:translate-x-2 transition-transform duration-300" /></span>
    </a>
  </Button>
);

const ClaudeCode = () => (
  <div className="bg-white min-h-screen">
    <section className="relative overflow-hidden bg-gradient-to-br from-lbl-ink via-lbl-ink to-lbl-ink/90 text-white">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-20 left-10 w-72 h-72 bg-lbl-orange rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-lbl-orange rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 min-w-0 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 text-lg font-medium"><Zap className="h-4 w-4 text-lbl-orange shrink-0" />Private, Hands-On Team Training</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">AI Training for Employees, <span className="text-lbl-orange whitespace-nowrap">Taught in Claude</span></h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto md:mx-0 mb-4 leading-relaxed">Walk in curious. Walk out operational.</p>
          <p className="text-lg text-white/60 max-w-2xl mx-auto md:mx-0 mb-8">We teach your whole team to use Claude on the work they already do. We come to your office or teach live online, and everyone works on their own laptop.</p>
          <div className="mb-8"><p className="text-2xl md:text-3xl lg:text-4xl font-bold whitespace-nowrap">Starting at $5,000 <span className="text-base lg:text-lg font-normal text-white/70">per team</span></p></div>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <ConsultationButton location="claude_code_hero" />
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white px-7 py-4 text-lg rounded-full font-bold" onClick={() => document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })}>See the Courses</Button>
          </div>
        </div>
        <div className="shrink-0"><img src={blueBotImg} alt="Blue AI bot Chief of Staff assistant" width={288} height={288} fetchPriority="high" className="w-52 h-52 md:w-72 md:h-72 drop-shadow-2xl animate-bounce-slow" /></div>
      </div>
    </section>

    <section id="courses" className="bg-lbl-paper py-16 md:py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4 text-center">Five AI Training Courses for Your Business</h2>
        <p className="text-lg text-gray-600 text-center mb-8">Take them stage by stage, or start where you are. Every session is private to your company.</p>
        <div className="relative grid grid-cols-5 max-w-3xl mx-auto mb-8">
          <div className="absolute left-[10%] right-[10%] top-[17px] md:top-[22px] border-t-2 border-dotted border-[#c4b1d9]" aria-hidden="true" />
          {stages.map((stage, i) => <button key={stage.name} type="button" aria-label={`Go to stage ${i + 1}: ${stage.name}`} className="relative flex flex-col items-center gap-2 min-w-0 min-h-11 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lbl-orange" onClick={() => document.getElementById(`course-${i + 1}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })}>
            <span className="flex items-center justify-center w-[34px] h-[34px] md:w-11 md:h-11 rounded-full font-bold text-base md:text-lg" style={{ background: stage.color, color: stage.ink }}>{i + 1}</span>
            <span className="text-xs md:text-sm font-semibold text-lbl-ink">{stage.name}</span>
          </button>)}
        </div>
        <div>
          {courses.map((course, i) => {
            const stage = stages[i];
            if (!stage) return null;
            const { Scene } = stage;
            return <Fragment key={course.name}>
              {i > 0 && <div className="h-[22px] w-0 border-l-2 border-dotted border-[#c4b1d9] mx-auto" aria-hidden="true" />}
              <article id={`course-${i + 1}`} data-testid={`course-${i + 1}`} className="scroll-mt-24 bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row min-w-0">
                <div className={`h-[190px] md:h-auto md:min-h-[270px] md:w-2/5 shrink-0 overflow-hidden ${i === 4 ? "" : "p-[18px]"} ${i % 2 === 1 ? "md:order-2" : ""}`} style={{ background: stage.background }} aria-hidden="true"><Scene /></div>
                <div className="min-w-0 md:w-3/5 p-5 md:px-8 md:py-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded-full px-3 py-1 text-sm font-bold" style={{ background: stage.color, color: stage.ink }}>Stage {i + 1}: {stage.name}</span>
                    {[course.length, course.size].map((pill) => <span key={pill} className="rounded-full border border-gray-300 px-3 py-1 text-sm font-semibold text-gray-600">{pill}</span>)}
                  </div>
                  <h3 className="text-2xl font-bold text-lbl-ink mb-1">{course.name}</h3>
                  <p className="text-base font-semibold text-gray-600 mb-2">{course.who}</p>
                  <p className="text-base leading-6 text-gray-600 mb-3">{course.description}</p>
                  <div className="rounded-2xl px-4 py-3" style={{ background: stage.tint }}>
                    <p className="text-sm font-bold mb-0.5" style={{ color: stage.label }}>They leave with</p>
                    <p className="text-base leading-6 text-gray-700">{course.takeaway}</p>
                  </div>
                </div>
              </article>
            </Fragment>;
          })}
        </div>
        <div className="text-center mt-10"><p className="text-lg text-gray-600 mb-5">Not sure where to start? We'll help you pick.</p><ConsultationButton location="claude_code_courses" /></div>
      </div>
    </section>

    <section className="bg-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-orange-50 border border-lbl-orange/20 rounded-2xl p-6 sm:p-8">
          <h3 className="text-2xl font-bold text-lbl-ink mb-4">Is Your Business in Massachusetts?</h3>
          <p className="text-gray-600 text-lg mb-4">The state's Workforce Training Fund Express Program reimburses eligible small businesses up to $15,000 a year for pre-approved training. Several of our courses are on the list.</p>
          <a href="/comm-corp-express-ai-training-in-ma" className="text-lg font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange">See how the grant works</a>
        </div>
      </div>
    </section>

    <section className="bg-lbl-paper py-16 md:py-20">
      <figure className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-lbl-orange/5 border-l-4 border-lbl-orange rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-6">
          <img src={mollyPapermaster.url} alt="Molly Papermaster, Chief of Staff at The Engine" className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover shrink-0" loading="lazy" />
          <div><blockquote className="text-lg md:text-xl text-lbl-ink leading-relaxed italic">"I honestly wasn't sure we'd see real adoption. Getting a busy team to change how they work is its own challenge. But people picked this up quickly because it was built around what they were already doing. Watching the team get time back in their week to focus on the work that actually moves the needle for our company has been the real win."</blockquote><figcaption className="mt-4 text-base font-semibold text-lbl-ink">Molly Papermaster<span className="block font-normal text-gray-600">Chief of Staff, The Engine (Cambridge)</span></figcaption></div>
        </div>
        <div className="mt-5 text-center"><Link to="/case-studies/engine" className="text-lg font-semibold text-lbl-ink underline hover:text-lbl-orange">Read the case study</Link></div>
      </figure>
    </section>

    <IntegrationsSection heading="Works With the Tools Your Team Already Uses" text="These are the familiar ones. There's no set list, so ask us about yours." />

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4">Why Learn With Us</h2>
          <p className="text-gray-600 text-lg">Launch by Lunch is an Anthropic Certified Partner. We've taught more than 100 workshops to more than 4,500 people, and everything we teach is hands-on.</p>
        </div>
      </section>

    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">Common Questions</h2>
      <div className="space-y-6">{questions.map(({ question, answer }) => <Card key={question} className="border border-gray-200 rounded-2xl"><CardContent className="p-6 sm:p-8"><h3 className="text-xl font-bold text-lbl-ink mb-3">{question}</h3><p className="text-gray-600 text-lg">{answer}</p></CardContent></Card>)}</div>
    </section>

    <section id="workshops" className="bg-lbl-paper py-12 md:py-16 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-lbl-ink mb-4 text-center">Just You? Join a Public Workshop</h2>
        <p className="text-lg text-gray-600 text-center mb-6">We run two workshops in downtown Boston every quarter, both on the same day. Take one, or do both.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="rounded-2xl border-gray-200"><CardContent className="p-5"><h3 className="text-xl font-bold text-lbl-ink mb-3">Claude 101: Set Up Your Workspace</h3><p className="text-lg text-lbl-ink mb-2">$199 per seat, 10:00 a.m. to 12:00 p.m.</p><p className="text-lg text-gray-600">For people who are new to Claude.</p></CardContent></Card>
          <Card className="rounded-2xl border-gray-200"><CardContent className="p-5"><h3 className="text-xl font-bold text-lbl-ink mb-3">Claude 201: Build Your Chief of Staff</h3><p className="text-lg text-lbl-ink mb-2">$299 per seat, 1:00 to 3:00 p.m.</p><p className="text-lg text-gray-600">For people ready to connect their tools.</p></CardContent></Card>
        </div>
        <div className="text-center mt-6">
          <Button asChild className="rounded-full font-semibold bg-lbl-orange hover:bg-lbl-orange/90 text-white"><a href="https://luma.com/launchbylunch" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('event_registration_click', { location: 'claude_code' })}>See Dates and Reserve</a></Button>
          <p className="text-sm text-gray-600 mt-3">You'll find the exact address on the registration page. Tickets aren't refundable.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <figure className="rounded-2xl bg-white/80 p-5 border border-gray-100"><blockquote className="text-base text-gray-700 italic leading-relaxed mb-3">"Turns out I'd rather trudge through unplowed streets to get into Boston than figure out Claude Code in my pajamas at home...this was so much more efficient and fun than reading through docs on my own! I highly recommend it for anyone curious about how to kick off real workflow optimization as a solopreneur!"</blockquote><figcaption className="font-bold text-lbl-ink text-base">Farah Hussain</figcaption></figure>
          <figure className="rounded-2xl bg-white/80 p-5 border border-gray-100"><blockquote className="text-base text-gray-700 italic leading-relaxed mb-3">"I would have just kept putting this off if I hadn't shown up here today. I needed to drive into Boston and sit on this couch to finally get it done!"</blockquote><figcaption className="font-bold text-lbl-ink text-base">Jeff Wechsler</figcaption></figure>
        </div>
        <p className="text-lg text-gray-600 text-center mt-8">Want a Chief of Staff built for you instead? It's $3,500. <Link to="/services#chief-of-staff" className="font-semibold text-lbl-ink underline hover:text-lbl-orange">See what's included</Link></p>
      </div>
    </section>
    <Footer />
  </div>
);

export default ClaudeCode;
