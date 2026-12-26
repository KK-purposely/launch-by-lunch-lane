import type React from "react";
import { Link } from "@/lib/router-compat";
import { trackEvent } from "@/lib/analytics";
import simoneBernsteinPhoto from "@/assets/simone-bernstein.png.asset.json";
import { Flame, Compass, Users, Sparkles, ClipboardList, Presentation, Workflow, RefreshCw, ArrowRight } from "lucide-react";

const DISCOVERY_URL = "https://calendly.com/karen-launchbylunch/30min";
const LUMA_URL = "https://luma.com/launchbylunch";

export type Card = {
  eyebrow?: string;
  name: string;
  price?: string;
  meta: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  included: string[];
  deliverables?: string[];
  bestFor: string;
  note?: string;
  cta: { label: string; href: string; external?: boolean; internal?: boolean };
  secondaryLink?: { label: string; href: string };
  footnote?: React.ReactNode;
  quote?: { text: string; name: string; title: string; image?: string };
};

type CardTheme = {
  surface: string;
  bar: string;
  divider: string;
};

const CARD_THEMES: Record<string, CardTheme> = {
  "Discovery Call": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-ink to-lbl-eggplant",
    divider: "border-lbl-ink/10",
  },
  "Join a Public Workshop": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-magenta to-lbl-orange",
    divider: "border-lbl-orange/10",
  },
  "Custom-Built Chief of Staff": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-eggplant via-lbl-magenta to-lbl-orange",
    divider: "border-lbl-magenta/10",
  },
  "AI Readiness Assessment": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-eggplant to-lbl-magenta",
    divider: "border-lbl-eggplant/10",
  },
  "Private Team Workshop": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-orange to-lbl-magenta",
    divider: "border-lbl-orange/10",
  },
  "Strategic Implementation": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-ink to-lbl-magenta",
    divider: "border-lbl-ink/10",
  },
  "Monthly AI Advisory Retainer": {
    surface: "bg-white",
    bar: "bg-gradient-to-r from-lbl-magenta to-lbl-ink",
    divider: "border-lbl-magenta/10",
  },
};

export const cards: Card[] = [
  {
    name: "Discovery Call",
    price: "Free",
    meta: "30 minutes",
    icon: Compass,
    desc: "No jargon. No enterprise sales pitch. Just a conversation.",
    included: [
      "Where AI can save you time and money right now",
      "A candid read on whether AI is even worth it for your business",
      "A clear next step, with no pressure",
    ],
    bestFor: "Any small-business owner curious where to start.",
    cta: { label: "Schedule discovery call", href: DISCOVERY_URL, external: true },
  },
  {
    name: "Join a Public Workshop",
    price: "$199 to $299",
    meta: "per seat, per session",
    icon: Users,
    desc: "Hands-on, cohort-style sessions where you build something real in Claude and walk out using it.",
    included: [
      "Live build against real work",
      "A playbook you keep",
      "Topics across AI for productivity, marketing, and getting comfortable with Claude",
      "Laptop open, system live before you leave",
    ],
    bestFor: "Individuals and team members who learn by doing.",
    cta: { label: "See the workshop calendar", href: LUMA_URL, external: true },
  },
  {
    name: "Custom-Built Chief of Staff",
    price: "$3,500",
    meta: "Done-for-you build, plus follow-up sessions",
    badge: "Most individualized",
    icon: Sparkles,
    desc: "We build your personal AI Chief of Staff for you, fully configured and live. An AI briefing hub that pulls your calendar, email, notes, and CRM into a single pane of glass in Claude.",
    included: [
      "A roughly 90-minute deep dive into how you work, where your gaps are, and what you want AI to take off your plate",
      "Built-in context for you, your work, and your goals, so it makes decisions the way you would",
      "A context-rich Chief of Staff that pulls your calendar, email, notes, and CRM into one daily briefing",
      "A daily executive briefing that surfaces your tasks automatically, plus an AI news digest and a built-in accountability system",
      "Works with hundreds of tools like Gmail, Google Calendar, Drive, Slack, Notion, Zoom, HubSpot, Airtable, Trello, Asana, Zapier, and Fathom",
      "Two one-hour implementation sessions after the build, so the system fits the way you actually work",
      
    ],
    bestFor: "Business owners, consultants, and solo operators juggling many priorities.",
    quote: {
      text: "It's been a huge help. I've been focused on capacity lately, and finding real solutions to the load I carry every day. My Chief of Staff lets me put down the weight until I need to pick it back up.",
      name: "Simone Bernstein",
      title: "CEO, Wellth Society",
      image: simoneBernsteinPhoto.url,
    },
    cta: { label: "Talk about your Chief of Staff", href: "/contact", internal: true },
  },
  {
    name: "AI Readiness Assessment",
    meta: "1 to 2 weeks",
    badge: "Recommended starting point for teams",
    icon: ClipboardList,
    desc: "Before we build anything, we listen. A clear-eyed read on where AI pays off for your small business and where it does not.",
    included: [
      "A working session with your team",
      "An audit of your current tools and workflows",
      "AI automation recommendations",
      "Realistic ROI projections",
      "A plain-English executive summary",
    ],
    deliverables: ["AI Opportunity Map", "Priority Matrix", "Adoption Roadmap", "Executive Brief"],
    bestFor: "Small-business owners who want a plan before they spend.",
    cta: { label: "Start with an assessment", href: "/contact", internal: true },
    secondaryLink: { label: "See how the audit works", href: "/ai-consultant-small-business-boston" },
  },
  {
    name: "Private Team Workshop",
    price: "Starting at $5,000",
    meta: "From 3 hours, up to 15 people",
    icon: Presentation,
    desc: "We come to your team. A private, hands-on session where everyone builds real workflows in Claude against your own tools.",
    included: [
      "Role-specific workflows",
      "A prompt and playbook library your team keeps",
      "Tool recommendations that cut redundant subscriptions",
      "Everyone leaves able to do it themselves",
    ],
    bestFor: "Teams ready to put AI to work together, this week.",
    cta: { label: "Book a team workshop", href: "/claude-code-ai-training", internal: true },
    footnote: (
      <>
        If you&apos;re in MA, ask us about the free mini-grant program for on-site AI education.
      </>
    ),
  },
  {
    name: "Strategic Implementation",
    price: "$15,000 to $50,000",
    meta: "Scope-dependent",
    icon: Workflow,
    desc: "We build the custom AI workflows that move the needle, train your team on them, and hand you the keys.",
    included: [
      "A dedicated team",
      "Weekly updates",
      "Custom integrations against your real systems",
      "Hands-on team training",
      "A live dashboard",
      "30 days of support after launch",
    ],
    deliverables: [
      "Customer service automation",
      "Document processing",
      "Sales intelligence",
      "Internal knowledge bases",
      "Reporting dashboards",
    ],
    note: "Custom scope is set with you after the assessment, so you are never guessing.",
    bestFor: "Businesses ready to make AI part of how the whole team works.",
    cta: { label: "Scope an implementation", href: "/contact", internal: true },
    secondaryLink: { label: "See how a company brain works", href: "/company-brain" },
  },
  {
    name: "Monthly AI Advisory Retainer",
    price: "Starting at $1,500 / month",
    meta: "Ongoing partnership",
    icon: RefreshCw,
    desc: "Keep the momentum after we build. Ongoing strategy and support so results compound instead of fading.",
    included: [
      "Email support, answered within 48 to 72 hours",
      "Larger plans add monthly office hours with one of our trainers",
      "Larger plans also add a monthly webinar on what's new in AI",
      "Our top plan adds a strategy session with Karen and Ariel twice a year",
    ],
    bestFor: "Clients who finished an implementation and want to keep scaling.",
    cta: { label: "Talk about a retainer", href: "/contact", internal: true },
  },
];

const CTAButton = ({
  card,
  variant = "primary",
}: {
  card: Card;
  variant?: "primary" | "ghost";
}) => {
  const cls =
    variant === "primary"
      ? "btn-cta group"
      : "inline-flex items-center gap-2 h-[52px] px-7 rounded-full font-semibold text-[var(--lbl-eggplant)] border-2 border-[var(--lbl-eggplant)] hover:bg-[var(--lbl-eggplant)] hover:text-white transition-colors";
  const inner = (
    <>
      {card.cta.label}
      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
    </>
  );
  if (card.cta.internal) {
    return (
      <Link to={card.cta.href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={card.cta.href}
      target={card.cta.external ? "_blank" : undefined}
      rel={card.cta.external ? "noopener noreferrer" : undefined}
      onClick={() => {
        if (card.cta.href.includes("calendly.com")) trackEvent('book_consultation', { location: 'services_card' });
        else if (card.cta.href.includes("luma")) trackEvent('event_registration_click', { location: 'services_card' });
      }}
      className={cls}
    >
      {inner}
    </a>
  );
};

export const ServiceCard = ({ card, hideSecondaryLink = false }: { card: Card; hideSecondaryLink?: boolean }) => {
  const Icon = card.icon;
  const theme = (CARD_THEMES[card.name] ?? CARD_THEMES["Discovery Call"])!;
  return (
    <article
      id={card.name === "Custom-Built Chief of Staff" ? "chief-of-staff" : card.name === "Monthly AI Advisory Retainer" ? "monthly-support" : card.name === "Strategic Implementation" ? "custom-workflows" : undefined}
      className={`relative ${theme.surface} rounded-2xl overflow-hidden border`}
      style={{ boxShadow: "0 6px 18px rgba(23,10,31,0.08)", scrollMarginTop: "7rem" }}
    >
      {/* gradient top border */}
      <div
        className={`h-[4px] w-full ${theme.bar}`}
        aria-hidden
      />
      <div className="p-5 sm:p-7 grid gap-6 md:grid-cols-[1fr_1.4fr]">
        {/* left: name / price / cta */}
        <div className="flex flex-col">
          <div className="flex items-start gap-3 mb-4">
            <div
              className={`shrink-0 w-10 h-10 rounded-[12px] flex items-center justify-center text-white ${theme.bar}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            {card.badge && (
              <span className="inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-[var(--lbl-orange)]">
                {card.badge}
              </span>
            )}
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold text-[var(--lbl-eggplant)] tracking-tight leading-tight mb-2">
            {card.name}
          </h3>
          <div className="mb-2">
            {card.price && (
              <div className="text-2xl font-semibold text-[var(--lbl-ink)] tracking-tight">
                {card.price}
              </div>
            )}
            <div className={card.price ? "text-sm text-gray-600 mt-1" : "text-sm text-gray-600"}>{card.meta}</div>
          </div>
          <p className="text-base text-gray-700 leading-relaxed mt-3 mb-5">
            {card.desc}
          </p>

          {card.quote && (
            <blockquote className="relative mt-2 mb-6 pl-4 border-l-[3px] border-[var(--lbl-orange)]">
              <p className="text-base italic text-gray-700 leading-relaxed mb-3">
                &ldquo;{card.quote.text}&rdquo;
              </p>
              <footer className="flex items-center gap-3">
                {card.quote.image && (
                  <img
                    src={card.quote.image}
                    alt={card.quote.name}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-blue-500/50 shrink-0"
                    loading="lazy"
                  />
                )}
                <div>
                  <div className="font-semibold text-[var(--lbl-eggplant)] text-base">{card.quote.name}</div>
                  <div className="text-sm text-gray-500">{card.quote.title}</div>
                </div>
              </footer>
            </blockquote>
          )}

          <div className="mt-auto pt-2">
            <CTAButton card={card} />
            {card.secondaryLink && !hideSecondaryLink && (
              <Link to={card.secondaryLink.href} className="block mt-4 text-base font-semibold text-lbl-eggplant underline hover:text-lbl-orange">
                {card.secondaryLink.label}
              </Link>
            )}
          </div>
        </div>

        {/* right: included / deliverables / best for */}
        <div className={`md:border-l ${theme.divider} md:pl-8`}>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--lbl-orange)] mb-3">
            What&apos;s included
          </div>
          <ul className="space-y-2 mb-5">
            {card.included.map((item, i) => (
              <li key={i} className="flex gap-3 text-base text-gray-800 leading-relaxed">
                <Flame className="h-4 w-4 shrink-0 mt-0.5 text-[var(--lbl-orange)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {card.deliverables && (
            <div className="mb-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--lbl-eggplant)] mb-3">
                {card.name === "AI Readiness Assessment" ? "Deliverables" : "Common projects"}
              </div>
              <div className="flex flex-wrap gap-2">
                {card.deliverables.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center h-7 px-3 rounded-full text-sm font-medium text-[var(--lbl-eggplant)] border"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          )}

          {card.note && (
            <p className="text-sm text-gray-600 italic mb-5">{card.note}</p>
          )}

          <div className="pt-4 border-t">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--lbl-eggplant)] mb-2">
              Best for
            </div>
            <p className="text-base text-gray-800">{card.bestFor}</p>
          </div>

          {card.footnote && (
            <p className="mt-4 text-sm text-gray-500 leading-relaxed">{card.footnote}</p>
          )}
        </div>
      </div>
    </article>
  );
};

