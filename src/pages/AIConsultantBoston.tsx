import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ClipboardList, Map, ListChecks, Route, FileText, Building2, Users, RefreshCw } from "lucide-react";
import Footer from "@/components/Footer";
import { trackEvent } from "@/lib/analytics";

const CALL_URL = "https://calendly.com/karen-launchbylunch/30min";

const auditItems = [
  "How work really gets done, step by step",
  "The tools you pay for, and which ones you could drop",
  "The jobs that eat the most hours",
  "What only one person knows how to do",
  "Where AI is worth the money, and where it isn't",
];

const planCards = [
  { title: "An AI Opportunity Map", text: "Where AI can save you time and money.", icon: Map },
  { title: "A Priority List", text: "What to do first, what can wait, and what to skip.", icon: ListChecks },
  { title: "A Roadmap", text: "How to bring your team along, at a pace that works.", icon: Route },
  { title: "A Plain-English Summary", text: "Something you can share with your leaders.", icon: FileText },
];

const nextCards = [
  {
    title: "Build Your Company Brain",
    price: "$15,000 to $50,000, depending on scope.",
    text: "One place, built in Claude, that holds how your business works and connects to the tools you already use. We turn what's in one person's head into a system the whole team can use.",
    link: { label: "See how a company brain works", href: "/company-brain" },
    icon: Building2,
  },
  {
    title: "Train Your Team",
    price: "Private workshops start at $5,000.",
    text: "Hands-on sessions built around your team's real work. Everyone leaves with something they can use that day.",
    link: { label: "See our Claude training", href: "/claude-code" },
    icon: Users,
  },
  {
    title: "Stay With You After Launch",
    price: "Starts at $1,500 a month.",
    text: "Email support when your team gets stuck, with office hours and strategy sessions on larger plans.",
    icon: RefreshCw,
  },
];

const questions = [
  { question: "What does an AI consultant do?", answer: "A good one studies how your business works, finds where AI can help, gives you a plan for the whole company, and teaches your people to run it." },
  { question: "How much does an AI consultant cost?", answer: "It depends on your size and what you need. The first call is free. Private team workshops start at $5,000, larger builds run $15,000 to $50,000, and monthly support starts at $1,500. You'll know the price before any work starts." },
  { question: "Do we need to buy new software?", answer: "Usually not much. We connect the tools you already pay for and look for ones you can drop." },
  { question: "Is our information safe?", answer: "We agree on who can see what before we connect anything, and a person stays in the loop on important work like client emails and financial reports." },
  { question: "Is there grant money for this in Massachusetts?", answer: "For training, often yes. The state's Workforce Training Fund Express Program reimburses eligible small businesses up to $15,000 a year for pre-approved training. It doesn't cover consulting or builds.", link: { label: "See how the grant works", href: "/comm-corp-express-ai-training-in-ma" } },
  { question: "Where do you work?", answer: "We're at 100 Summer Street in downtown Boston. We work with small businesses across Massachusetts, in person or online." },
];

function CallButton() {
  return (
    <Button asChild size="lg" className="w-full sm:w-auto h-auto bg-lbl-orange hover:bg-lbl-orange/90 text-white px-6 py-4 text-lg rounded-full font-bold transition-all duration-300 shadow-xl hover:scale-105 whitespace-normal">
      <a href={CALL_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location: 'ai_consultant' })}>Book a Free 30-Minute Call</a>
    </Button>
  );
}

export default function AIConsultantBoston() {
  return (
    <div className="bg-white min-h-screen font-sans">
      <section className="relative overflow-hidden bg-gradient-to-br from-lbl-ink via-lbl-ink to-lbl-ink/90 text-white">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-20 left-10 w-72 h-72 bg-lbl-orange rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-lbl-orange rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">AI Consultant for Small Business <span className="text-lbl-orange">in Boston</span></h1>
          <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto mb-4 leading-relaxed">First we learn how you work. Then we plan where AI fits.</p>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">We start with an audit of how your company actually works: who does what, which tools you use, and where the hours go. Then we create one AI strategy for the whole company, so you make the most of what AI can do today and you're ready for what it can do in the years to come.</p>
          <picture className="block mb-10">
            <source media="(max-width: 767px)" srcSet="/images/ai-value-over-time-phone.webp" width={1080} height={2172} />
            <img
              src="/images/ai-value-over-time.webp"
              alt="Illustration of the value a business gets from AI over time. Two businesses start with the same tools. After AI agents arrive, the business with a system the whole team uses keeps climbing. The business that relies on one person who knows everything levels off, held back by fixing sloppy AI work, worrying about data and surprise AI bills."
              width={2440}
              height={1444}
              className="w-full h-auto max-w-[420px] md:max-w-none mx-auto rounded-2xl shadow-2xl"
            />
          </picture>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CallButton />
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-auto rounded-full border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white px-6 py-4 text-lg font-bold">
              <a href="/contact">Send Us a Note</a>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 pt-8 border-t border-white/20 text-lg text-white/80">
            {['Anthropic Certified Partner', '100+ workshops taught', '4,500+ people trained', 'We work only with small businesses'].map((item) => (
              <div key={item} className="min-w-0 flex items-start justify-center gap-2"><CheckCircle2 className="h-5 w-5 text-lbl-orange mt-1 shrink-0" /><span>{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6"><ClipboardList className="h-8 w-8 text-lbl-orange" /></div>
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4">It Starts With an Audit</h2>
          <p className="text-lg text-gray-600 mb-8">We listen before we build anything. We sit down with your team and look at:</p>
          <ul className="space-y-5">
            {auditItems.map((item) => <li key={item} className="flex items-start gap-3 text-lg text-gray-600"><CheckCircle2 className="h-6 w-6 text-lbl-orange mt-0.5 shrink-0" /><span>{item}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4 text-center">Then You Get One Plan for the Whole Company</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-6">When AI gets added one person and one tool at a time, everyone ends up doing it their own way. We plan for the whole company: your people, your tools, your training and your ground rules.</p>
          <p className="text-lg text-lbl-ink font-semibold text-center mb-8">You walk away with:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {planCards.map(({ title, text, icon: Icon }) => (
              <Card key={title} className="min-w-0 border border-gray-200 transition-all duration-300 hover:border-lbl-orange hover:shadow-[0_0_20px_rgba(255,138,0,0.3)] hover:-translate-y-1">
                <CardContent className="p-6 sm:p-8">
                  <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-5"><Icon className="h-8 w-8 text-lbl-orange" /></div>
                  <h3 className="text-2xl font-bold text-lbl-ink mb-4">{title}</h3>
                  <p className="text-lg text-gray-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-lg text-gray-600 text-center mt-8">AI keeps changing. Your plan is built so you can keep adding to it without starting over.</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">What We Can Do Next</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {nextCards.map((card) => {
              const Icon = card.icon;
              return (
                <Card key={card.title} className="min-w-0 flex flex-col border border-gray-200 transition-all duration-300 hover:border-lbl-orange hover:shadow-[0_0_20px_rgba(255,138,0,0.3)] hover:-translate-y-1">
                  <CardContent className="p-6 sm:p-8 flex flex-col flex-1">
                    <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-5"><Icon className="h-8 w-8 text-lbl-orange" /></div>
                    <h3 className="text-2xl font-bold text-lbl-ink mb-4">{card.title}</h3>
                    <p className="text-xl font-bold text-lbl-ink mb-5">{card.price}</p>
                    <p className="text-lg text-gray-600 flex-1">{card.text}</p>
                    {card.link && <a href={card.link.href} className="text-lg font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange mt-6">{card.link.label}</a>}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">What It Looks Like When It Works</h2>
          <Card className="border border-gray-200">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-lbl-ink mb-4">The Engine, 37 people</h3>
              <p className="text-lg text-gray-600 mb-8">People there were already using AI, each in their own way. We built one shared company brain and a set of automations, then taught the whole staff how to use them. One team, The Builder Platform, went from supporting 9 NSF Engines to 21 without adding anyone. They report getting back about 1,500 hours a year.</p>
              <blockquote className="border-l-4 border-lbl-orange pl-5 mb-6">
                <p className="text-xl text-lbl-ink leading-relaxed">"Launch by Lunch built something that fits our existing tool stack and the requirements of how we do our work every day. And that made the investment worth it."</p>
              </blockquote>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                <img src="/case-studies/engine/katherine-otway.jpg" alt="Katherine Otway" width={80} height={80} loading="lazy" className="w-20 h-20 object-cover object-top rounded-full shrink-0" />
                <p className="text-lg text-gray-600">Katherine Otway, Chief Marketing Officer, The Engine</p>
              </div>
              <a href="/case-studies/engine" className="text-lg font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange" onClick={() => trackEvent('case_study_click', { location: 'ai_consultant' })}>Read the full story</a>
            </CardContent>
          </Card>
          <p className="text-2xl font-bold text-lbl-ink text-center mt-8">Nobody got replaced. Everybody got better.</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">Common Questions</h2>
          <div className="space-y-6">
            {questions.map(({ question, answer, link }) => (
              <Card key={question} className="border border-gray-200 rounded-2xl">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-lbl-ink mb-3">{question}</h3>
                  <p className="text-lg text-gray-600">{answer}</p>
                  {link && <a href={link.href} className="inline-block text-lg font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange mt-4">{link.label}</a>}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4">Not Sure Where to Start?</h2>
          <p className="text-lg text-gray-600 mb-8">That's what the first call is for. Bring the task you're most tired of doing.</p>
          <CallButton />
        </div>
      </section>
      <Footer />
    </div>
  );
}
