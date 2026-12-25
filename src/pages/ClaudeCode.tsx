import blueBotImg from "@/assets/blue-bot-chief-of-staff.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Users, Wrench, Building2, CheckCircle2, Zap, Laptop } from "lucide-react";
import Footer from "@/components/Footer";
import IntegrationsSection from "@/components/claude-code/IntegrationsSection";
import WorkshopTestimonials from "@/components/claude-code/WorkshopTestimonials";
import { trackEvent } from "@/lib/analytics";

const workshops = [
  {
    title: "Claude 101: Set Up Your Workspace",
    price: "$199 per seat.",
    time: "10:00 a.m. to 12:00 p.m.",
    description: "For people who are new to Claude. You'll leave with:",
    items: [
      "Claude Cowork set up with your own projects and connected tools",
      "A clear way to ask Claude for what you need",
      "A skill that helps Claude write in your voice",
      "The start of your own library of saved skills",
      "Ground rules for using AI responsibly",
    ],
    marchUrl: "https://luma.com/launchby-l58p",
    juneUrl: "https://luma.com/launchby-r3fh",
  },
  {
    title: "Claude 201: Build Your Chief of Staff",
    price: "$299 per seat.",
    time: "1:00 to 3:00 p.m.",
    description: "For people ready to connect their tools. You'll leave with:",
    items: [
      "A Chief of Staff that knows your goals, your responsibilities and how you make decisions",
      "Your email, calendar, documents and CRM working together",
      "A daily briefing that pulls your tasks and commitments",
      "A one-hour virtual follow-up that Friday, so you can fine-tune it and get unstuck",
    ],
    marchUrl: "https://luma.com/launchby-8nch",
    juneUrl: "https://luma.com/launchby-ctaz",
  },
];

const privateOptions = [
  {
    title: "Done-for-You Chief of Staff",
    price: "$3,500",
    description: "We build it for you. It starts with a deep dive of about 90 minutes and includes two one-hour sessions after the build.",
    button: "Get Started",
    icon: Wrench,
  },
  {
    title: "Private Team Workshop",
    price: "Starting at $5,000",
    description: "We come to your team for a half or full day, with up to about 12 people.",
    button: "Schedule for Your Team",
    icon: Building2,
  },
];

const questions = [
  { question: "Do I need any tech experience?", answer: "You don't need any for Claude 101. If you're new to Claude, start there." },
  { question: "What should I bring?", answer: "Bring a laptop with the Claude desktop app installed and a paid Claude plan you can log in to. For 101, have a few of your own LinkedIn posts handy too." },
  { question: "Where are the workshops?", answer: "We meet in person in downtown Boston. You'll find the exact address on the registration page." },
  { question: "Can I take both on the same day?", answer: "Yes. 101 runs in the morning and 201 starts at 1:00 p.m." },
  { question: "Can you train my whole team?", answer: "Yes. We'll come to you and build the session around your team's real work." },
  { question: "Can I get a refund?", answer: "Tickets aren't refundable." },
];

const ClaudeCode = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-lbl-ink via-lbl-ink to-lbl-ink/90 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-lbl-orange rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-lbl-orange rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 min-w-0 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 text-lg font-medium">
              <Zap className="h-4 w-4 text-lbl-orange shrink-0" />
              Live, Hands-On Workshops
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Claude Training and Workshops <span className="text-lbl-orange">in Boston</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto md:mx-0 mb-4 leading-relaxed">
              Walk in curious. Walk out operational.
            </p>
            <p className="text-lg text-white/60 max-w-2xl mx-auto md:mx-0 mb-10">
              We teach small-business owners and their teams to use Claude on their real work. You bring your laptop and your to-do list. We help you set everything up before you leave.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                size="lg"
                className="bg-lbl-orange hover:bg-lbl-orange/90 text-white px-10 py-4 text-lg rounded-full font-bold transition-all duration-300 shadow-2xl hover:scale-105 group"
                onClick={() => document.getElementById("workshops")?.scrollIntoView({ behavior: "smooth" })}
              >
                <span className="flex items-center gap-3">
                  See Workshop Dates
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </Button>
            </div>
          </div>
          <div className="shrink-0">
            <img
              src={blueBotImg}
              alt="Blue AI bot Chief of Staff assistant"
              width={288}
              height={288}
              fetchPriority="high"
              className="w-52 h-52 md:w-72 md:h-72 drop-shadow-2xl animate-bounce-slow"
            />
          </div>
        </div>
      </section>

      <section id="workshops" className="bg-lbl-paper py-16 md:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4 text-center">Public Workshops in Downtown Boston</h2>
          <p className="text-lg text-gray-600 text-center mb-10 max-w-3xl mx-auto">Next dates: Wednesday, March 17 and Wednesday, June 16, 2027. Take one, or do both on the same day.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workshops.map((workshop) => (
              <Card key={workshop.title} className="min-w-0 relative flex flex-col transition-all duration-300 border border-gray-200 hover:border-lbl-orange hover:shadow-[0_0_20px_rgba(255,138,0,0.3)] hover:-translate-y-1">
                <CardContent className="flex flex-col flex-1 p-6 sm:p-8 pt-10">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5"><Users className="h-8 w-8 text-blue-600" /></div>
                  <h3 className="text-2xl font-bold text-lbl-ink mb-5">{workshop.title}</h3>
                  <p className="text-3xl font-bold text-lbl-ink mb-2">{workshop.price}</p>
                  <p className="text-lg text-gray-500 mb-5">{workshop.time}</p>
                  <p className="text-gray-600 text-lg mb-4">{workshop.description}</p>
                  <ul className="space-y-4 flex-1 mb-8">
                    {workshop.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-gray-600 text-lg"><CheckCircle2 className="h-6 w-6 text-lbl-orange mt-0.5 shrink-0" /><span>{item}</span></li>
                    ))}
                  </ul>
                  <div className="space-y-3">
                    <Button asChild className="w-full rounded-full font-semibold transition-all duration-300 bg-lbl-ink hover:bg-lbl-orange text-white">
                      <a href={workshop.marchUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('event_registration_click', { location: 'claude_code', workshop: workshop.title })}>Reserve March 17</a>
                    </Button>
                    <Button asChild variant="outline" className="w-full rounded-full font-semibold border-lbl-ink text-lbl-ink hover:bg-lbl-paper">
                      <a href={workshop.juneUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('event_registration_click', { location: 'claude_code', workshop: workshop.title })}>Reserve June 16</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 px-4 sm:px-6">
        <WorkshopTestimonials testimonials={[
          { quote: "Turns out I'd rather trudge through unplowed streets to get into Boston than figure out Claude Code in my pajamas at home...this was so much more efficient and fun than reading through docs on my own! I highly recommend it for anyone curious about how to kick off real workflow optimization as a solopreneur!", name: "Farah Hussain" },
        ]} />
      </section>

      <IntegrationsSection />

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">Want Something Just for You or Your Team?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {privateOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card key={option.title} className="min-w-0 relative flex flex-col transition-all duration-300 border border-gray-200 hover:border-lbl-orange hover:shadow-[0_0_20px_rgba(255,138,0,0.3)] hover:-translate-y-1">
                  <CardContent className="flex flex-col flex-1 p-6 sm:p-8 pt-10">
                    <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-5"><Icon className="h-8 w-8 text-lbl-orange" /></div>
                    <h3 className="text-2xl font-bold text-lbl-ink mb-5">{option.title}</h3>
                    <p className="text-3xl font-bold text-lbl-ink mb-5">{option.price}</p>
                    <p className="text-gray-600 text-lg flex-1 mb-8">{option.description}</p>
                    <Button asChild className="w-full rounded-full font-semibold transition-all duration-300 bg-lbl-ink hover:bg-lbl-orange text-white">
                      <a href="https://forms.gle/VX1z8FJfGSr8D1AD6" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('workshop_inquiry_click', { location: 'claude_code', workshop: option.title })}>{option.button}</a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-10 bg-orange-50 border border-lbl-orange/20 rounded-2xl p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-lbl-ink mb-4">Is Your Business in Massachusetts?</h3>
            <p className="text-gray-600 text-lg mb-4">The state's Workforce Training Fund Express Program reimburses eligible small businesses up to $15,000 a year for pre-approved training. Several of our courses are on the list.</p>
            <a href="/comm-corp-express-ai-training-in-ma" className="text-lg font-semibold text-lbl-ink underline underline-offset-4 hover:text-lbl-orange">See how the grant works</a>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-lbl-orange/5 via-transparent to-lbl-ink/5 py-12 px-4 sm:px-6">
        <WorkshopTestimonials testimonials={[
          { quote: "I would have just kept putting this off if I hadn't shown up here today. I needed to drive into Boston and sit on this couch to finally get it done!", name: "Jeff Wechsler" },
        ]} />
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4">Why Learn With Us</h2>
          <p className="text-gray-600 text-lg">Launch by Lunch is an Anthropic Certified Partner. We've taught more than 100 workshops to more than 4,500 people, and everything we teach is hands-on.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-10 text-center">Common Questions</h2>
        <div className="space-y-6">
          {questions.map(({ question, answer }) => (
            <Card key={question} className="border border-gray-200 rounded-2xl">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-lbl-ink mb-3">{question}</h3>
                <p className="text-gray-600 text-lg">{answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-lbl-paper py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6"><Laptop className="h-12 w-12 text-lbl-orange" /></div>
          <h2 className="text-3xl md:text-4xl font-bold text-lbl-ink mb-4">Not Sure Which One Fits?</h2>
          <p className="text-gray-500 text-lg mb-8">Book a free 30-minute call and we'll help you choose.</p>
          <Button asChild size="lg" className="bg-lbl-orange hover:bg-lbl-orange/90 text-white px-10 py-4 text-lg rounded-full font-bold transition-all duration-300 shadow-xl hover:scale-105 group">
            <a href="https://calendly.com/karen-launchbylunch/30min" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('book_consultation', { location: 'claude_code' })}>
              <span className="flex items-center gap-3">Schedule a Call<ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" /></span>
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ClaudeCode;
