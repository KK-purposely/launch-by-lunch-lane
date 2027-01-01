// Structured data (JSON-LD) carried over unchanged from index.html and the page files.

export const aiConsultantBostonJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI consulting for small business",
  description: "Boston AI consultants for small business. We audit how you work, then build one AI strategy for the whole company. Anthropic Certified Partner.",
  url: "https://launchbylunch.co/ai-consultant-small-business-boston",
  areaServed: { "@type": "State", name: "Massachusetts" },
  provider: {
    "@type": "Organization",
    name: "Launch by Lunch",
    url: "https://launchbylunch.co",
    telephone: "+1-857-203-0347",
    address: {
      "@type": "PostalAddress",
      streetAddress: "24 School Street",
      addressLocality: "Boston",
      addressRegion: "MA",
      postalCode: "02108",
      addressCountry: "US",
    },
  },
};

export const companyBrainJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI implementation for small business: company brain",
  description: "We put AI to work in your small business: one shared system in Claude, with AI workflows built around your team and tools. Starts at $15,000.",
  url: "https://launchbylunch.co/company-brain",
  provider: aiConsultantBostonJsonLd.provider,
};

export const constructionJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI consulting and training for construction companies",
  description: "Boston-based AI consulting and hands-on training for construction companies in MA, RI, CT and NH. Daily reports, RFIs, bids and job costs, in your tools.",
  url: "https://launchbylunch.co/ai-for-construction-companies",
  areaServed: [
    { "@type": "State", name: "Massachusetts" },
    { "@type": "State", name: "Rhode Island" },
    { "@type": "State", name: "Connecticut" },
    { "@type": "State", name: "New Hampshire" },
  ],
  provider: aiConsultantBostonJsonLd.provider,
};

export const siteFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is AI automation for small business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "AI automation for small business means using artificial intelligence to handle repetitive, time-consuming tasks that currently drain your team's energy. At Launch by Lunch, we use Claude as a central intelligence layer that connects the tools you already use, your email, calendar, CRM, documents, Slack, and more, so they can communicate with each other seamlessly. Instead of jumping between a dozen apps to find information or complete a workflow, you get a single pane of glass where AI handles the repetitive work across all of them. This means less manual data entry, fewer missed follow-ups, faster response times to customers, and more hours in your week to focus on growing the business rather than managing it."
      }
    },
    {
      "@type": "Question",
      "name": "How can a small business owner actually start using AI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The best way to start is by picking one or two repetitive workflows that are eating up your team's time, things like inbox triage, meeting follow-ups, daily reporting, or lead routing. We help you map those workflows and then let Claude orchestrate them across your existing tools. Because Claude can connect to nearly every platform you already pay for, you don't need to rip anything out or buy a whole new software stack. You simply add an intelligence layer on top that ties everything together. Most small business owners are surprised by how quickly they see results, often within the first few weeks, because the AI is working with the tools and processes your team already knows."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need new software or expensive tools to add AI to my business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. One of the biggest misconceptions about AI for small business is that you need to invest in expensive new software or rip out your existing systems. The reality is that most small businesses already have the tools they need. We use Claude as the connective tissue between your existing platforms, giving you one place to ask questions, take action, and get work done across email, documents, calendar, CRM, project management, and more. You don't need to buy a stack of new software or pay for another dozen subscriptions. The value comes from making what you already own work together intelligently, not from adding more complexity to your tech stack."
      }
    },
    {
      "@type": "Question",
      "name": "What is a single pane of glass for AI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A single pane of glass means one unified interface, powered by Claude, where you can see, understand, and act on information from every tool your business runs on. Instead of context-switching between ten different browser tabs, five apps, and a scattered inbox, you ask once and Claude pulls the right data, summarizes it, drafts a response, schedules a meeting, or executes a workflow across all connected systems. For a small business owner, this is transformative. You no longer have to hunt through spreadsheets for a customer note or dig through Slack to find a decision. Everything is accessible, actionable, and connected in one intelligent workspace."
      }
    },
    {
      "@type": "Question",
      "name": "Is AI safe for a small business to adopt?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, when it is set up thoughtfully and with the right guardrails. We help small business owners adopt AI in a people-first way, which means clear role-based access controls, data privacy protections, and a phased rollout that brings your team along rather than surprising them. Claude operates within the permissions of the tools you already use, so it cannot access what your employees cannot access. We also help you establish review checkpoints for high-stakes workflows, like customer communications or financial reporting, so a human stays in the loop where it matters. The goal is to make your business faster and more efficient without ever compromising trust, accuracy, or security."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to see results from AI automation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most small businesses see meaningful time savings within the first few weeks of implementation. Once Claude is wired into your core tools as a single pane of glass, the repetitive work that used to eat hours of your week, generating reports, scheduling meetings, drafting follow-up emails, routing leads, updating spreadsheets, gets handled automatically or with minimal input. The timeline depends on the complexity of your workflows, but because we build on top of tools your team already uses, there is no steep learning curve or months-long migration. Your people continue working the way they always have, except now Claude is working alongside them, handling the busywork so they can focus on the strategy, the relationships, and the creative problem-solving that actually grows the business."
      }
    }
  ]
};

export const indexQuestions: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    "q": "What is AI automation for small business?",
    "a": "It means AI handles the repetitive work, like follow-ups, weekly reports and first drafts, so your team can spend time on the work only they can do. We build it with Claude and connect it to the tools you already use, such as email, calendar, documents and your CRM."
  },
  {
    "q": "What does it cost?",
    "a": "The first call is free. Public workshops are $199 to $299 a seat. A custom-built Chief of Staff is $3,500, private team workshops start at $5,000, larger builds run $15,000 to $50,000, and monthly support starts at $1,500. You'll know the price before any work starts."
  },
  {
    "q": "Is our data safe?",
    "a": "We agree on who can see what before we connect anything, and a person stays in the loop on important work like client emails and financial reports."
  },
  {
    "q": "Can a grant pay for training?",
    "a": "In Massachusetts, often. The state's Workforce Training Fund Express Program reimburses eligible businesses with 100 or fewer Massachusetts employees up to $15,000 a year for pre-approved training. It doesn't cover consulting or builds. Rhode Island and New Hampshire have their own training grant programs, so ask us what might apply.",
    "link": {
      "label": "See how the Massachusetts grant works",
      "href": "/comm-corp-express-ai-training-in-ma"
    }
  },
  {
    "q": "Do you come to Rhode Island, Connecticut and New Hampshire?",
    "a": "Yes. We're based at 24 School Street in downtown Boston, and we work with small and mid-size businesses across Massachusetts, Rhode Island, Connecticut and New Hampshire, in person or online."
  },
  {
    "q": "How do we get started?",
    "a": "With a free 30-minute call. Bring the task you're most tired of doing. If you want a plan for the whole company, we start with an audit of how you work.",
    "link": {
      "label": "See how the audit works",
      "href": "/ai-consultant-small-business-boston"
    }
  }
];

export const indexJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: indexQuestions.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export const freeUpskillingMAJsonLd = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Free AI Upskilling for Massachusetts Small Businesses",
            description: "Massachusetts small businesses can access up to $15,000 per year in free AI and workforce upskilling through the Workforce Training Fund Express Program.",
            url: "https://launchbylunch.co/comm-corp-express-ai-training-in-ma",
            mainEntity: {
              "@type": "GovernmentService",
              name: "Massachusetts Workforce Training Fund Express Program",
              description: "A state initiative administered by Commonwealth Corporation that helps Massachusetts small businesses with 100 or fewer employees access up to $15,000 per year in fully funded training and AI upskilling.",
              provider: {
                "@type": "GovernmentOrganization",
                name: "Commonwealth Corporation",
                url: "https://commcorp.org",
              },
              serviceOperator: {
                "@type": "Organization",
                name: "Launch by Lunch",
                url: "https://launchbylunch.co",
              },
              areaServed: {
                "@type": "State",
                name: "Massachusetts",
              },
              audience: {
                "@type": "Audience",
                audienceType: "Massachusetts small businesses with 100 or fewer employees",
              },
            },
          };

