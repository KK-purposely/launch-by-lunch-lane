import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import JobThread from "@/components/visuals/JobThread";
import { trackEvent } from "@/lib/analytics";
import constructionBot from "@/assets/blue-bot-construction.png";

const CALL_URL = "https://calendly.com/karen-launchbylunch/30min";

/* Logo, height in pixels, and what construction teams use it for. */
const tools: { name: string; logo: string; h: number; use: string }[] = [
  { name: "Procore", logo: "/logos/construction/procore.svg", h: 17, use: "Projects, RFIs, daily logs" },
  { name: "Bluebeam", logo: "/logos/construction/bluebeam.svg", h: 30, use: "Drawings and markups" },
  { name: "Microsoft 365", logo: "/logos/construction/m365.svg", h: 30, use: "Outlook, Teams, SharePoint" },
  { name: "Smartsheet", logo: "/logos/construction/smartsheet.svg", h: 21, use: "Schedules and trackers" },
  { name: "Sage", logo: "/logos/construction/sage.svg", h: 32, use: "Accounting and estimating" },
  { name: "Trimble", logo: "/logos/construction/trimble.svg", h: 29, use: "Vista and Spectrum" },
  { name: "HubSpot", logo: "/logos/construction/hubspot.svg", h: 29, use: "Sales and marketing" },
  { name: "Salesforce", logo: "/logos/construction/salesforce.svg", h: 46, use: "Customers and jobs" },
];

const helps = [
  { title: "Project management", text: "Turn a week of daily logs into an owner update. Draft RFIs and submittal logs." },
  { title: "Estimating", text: "Compare bids side by side, check scope for gaps, and look up how you priced similar jobs." },
  { title: "Superintendents and field", text: "Dictate the daily report and the three-week look-ahead from the job site." },
  { title: "Finance", text: "See job cost and billing in one view, instead of rebuilding the same report by hand every month." },
  { title: "Business development", text: "Draft proposals and project write-ups that sound like your company." },
  { title: "People and HR", text: "Answer handbook questions and write onboarding checklists." },
];

const steps = [
  { title: "Align your leaders.", text: "In three hours, up to 10 leaders agree on how the company will use AI and what data stays out of it." },
  { title: "Train everyone.", text: "Claude 101 gives the whole office the same starting point, in groups of up to 15." },
  { title: "Train by department.", text: "Estimating learns on estimating work. Project managers learn on project work." },
  { title: "Build and connect.", text: "We connect your systems, then build a shared company brain or a live dashboard of your jobs." },
];

const questions = [
  { question: "How can a construction company use AI?", answer: "Start with the writing and the looking up. Claude can draft daily reports, owner updates and RFIs, compare bids, and find answers in your own documents. Your people make the decisions." },
  { question: "Does it work with Procore?", answer: "It can. We look at how you use Procore, then recommend either a direct connection or working from the reports you export." },
  { question: "Does our team need any tech experience?", answer: "No. Claude 101 is built for people who are new to AI." },
  { question: "Is our bid and job information safe?", answer: "We agree on who can see what before we connect anything, and a person stays in the loop on important work like client emails and financial reports." },
  { question: "What does it cost?", answer: "The first call is free. Team training starts at $5,000, and larger builds run $15,000 to $50,000. You'll know the price before any work starts." },
];

const textLink = "text-lg font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange";

function CallButton() {
  return (
    <Button asChild size="lg" className="w-full sm:w-auto h-auto bg-lbl-orange hover:bg-lbl-orange/90 text-white px-6 py-4 text-lg rounded-full font-bold transition-all duration-300 shadow-xl hover:scale-105 whitespace-normal">
      <a href={CALL_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location: 'construction' })}>Book a Free 30-Minute Call</a>
    </Button>
  );
}

export default function ConstructionCompanies() {
  return (
    <div className="bg-white min-h-screen font-sans">
      <section className="relative overflow-hidden bg-gradient-to-br from-lbl-ink via-lbl-ink to-lbl-ink/90 text-white">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-20 left-10 w-72 h-72 bg-lbl-orange rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-lbl-orange rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-20 lg:py-24 flex flex-col lg:flex-row items-center gap-4 lg:gap-10">
          <div className="min-w-0 flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-[42px] font-bold mb-6 leading-tight">AI Consulting and Training for <span className="text-lbl-orange md:block">Construction Companies</span></h1>
            <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto lg:mx-0 mb-4 leading-relaxed">We teach your team to hand the paperwork to Claude.</p>
            <p className="text-lg text-white/90 max-w-3xl mx-auto lg:mx-0 mb-10">First we learn how your company works, and plan where AI fits. Your project managers, estimators and superintendents already know the work. What eats their week is writing it all up. We train them to use Claude on daily reports, owner updates, RFIs and bid comparisons. Then we connect it to the software you already run, so it works from your jobs and your numbers.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <CallButton />
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-auto rounded-full border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white px-6 py-4 text-lg font-bold">
                <a href="/contact">Send Us a Note</a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-x-8 gap-y-1 text-base text-white/80">
              <li>Anthropic Certified Partner</li>
              <li>100+ workshops taught</li>
              <li>4,500+ people trained</li>
            </ul>
          </div>
          <img src={constructionBot} alt="Blue AI bot in an orange hard hat, holding a clipboard" width={288} height={288} fetchPriority="high" className="order-first lg:order-none shrink-0 w-44 h-44 lg:w-72 lg:h-72 drop-shadow-2xl animate-bounce-slow" />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-8 text-center">We work with the tools you use</h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {tools.map(({ name, logo, h, use }) => (
              <li key={name} className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-gray-200 px-3 py-5">
                <span className="flex h-12 max-w-full items-center gap-2">
                  <img src={logo} alt={name} style={{ height: h }} className="w-auto max-w-full object-contain" />
                  {name === "Microsoft 365" && <span aria-hidden="true" className="text-base font-semibold text-[#505050]">Microsoft 365</span>}
                </span>
                <span className="mt-1.5 text-center text-sm text-gray-600">{use}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">Where AI helps on a construction team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {helps.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-[#c4b1d9] pt-4">
                <h3 className="text-xl font-bold text-lbl-ink mb-1">{title}</h3>
                <p className="text-lg text-gray-600">{text}</p>
              </div>
            ))}
          </div>
          <p className="text-xl font-semibold text-lbl-ink text-center mt-10">Your people check the work before it goes to an owner, a sub or your books.</p>
        </div>
      </section>

      <section className="bg-white px-3 sm:px-6 py-16 md:py-20">
        <JobThread />
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">How we work with you</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lbl-ink text-lg font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold text-lbl-ink mb-1">{title}</h3>
                  <p className="text-lg text-gray-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-10 gap-y-4">
            <a href="/ai-consultant-small-business-boston" className={textLink}>See how our AI consulting works</a>
            <a href="/claude-code-ai-training" className={textLink}>See all five courses</a>
            <a href="/company-brain" className={textLink}>See how a company brain works</a>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-lbl-ink p-6 sm:p-10 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Massachusetts may pay for the training</h2>
            <p className="text-lg text-white/90">The state's Workforce Training Fund Express Program reimburses eligible businesses with 100 or fewer Massachusetts employees, up to $15,000 a year, for pre-approved training. Larger companies can look at the fund's General Program, which has its own application and rules. Neither one covers consulting or builds.</p>
            <div className="mt-6 rounded-2xl bg-white p-6">
              <h3 className="text-xl font-bold text-lbl-ink mb-1">You don't have to write the proposal yourself.</h3>
              <p className="text-lg text-gray-600">We have grant writers who know construction, and they can write it for you.</p>
            </div>
            <a href="/comm-corp-express-ai-training-in-ma" className="inline-block mt-6 text-lg font-semibold text-white underline underline-offset-4 hover:text-lbl-orange">See how the grant works</a>
          </div>
        </div>
      </section>

      <section className="bg-lbl-paper py-16">
        <figure className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <blockquote className="text-xl md:text-2xl font-medium text-lbl-ink leading-relaxed">"Launch by Lunch built something that fits our existing tool stack and the requirements of how we do our work every day. And that made the investment worth it."</blockquote>
          <figcaption className="mt-6 flex flex-col items-center gap-3 text-lg text-gray-600">
            <img src="/case-studies/engine/katherine-otway.jpg" alt="Katherine Otway" width={80} height={80} loading="lazy" className="w-20 h-20 object-cover object-top rounded-full" />
            Katherine Otway, Chief Marketing Officer, The Engine
          </figcaption>
        </figure>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">Common questions</h2>
          <div className="space-y-6">
            {questions.map(({ question, answer }) => (
              <Card key={question} className="border border-gray-200 rounded-2xl">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-lbl-ink mb-3">{question}</h3>
                  <p className="text-lg text-gray-600">{answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4">Not sure where to start?</h2>
          <p className="text-lg text-gray-600 mb-8">That's what the first call is for. Bring the report you're most tired of rebuilding.</p>
          <CallButton />
        </div>
      </section>
      <Footer />
    </div>
  );
}
