// Structured data (JSON-LD) carried over unchanged from index.html and the page files.

export const aiConsultantBostonJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI consulting for small business",
  description: "We audit how your small business works, then build one AI strategy for the whole company. Boston AI consultants and Anthropic Certified Partner.",
  url: "https://launchbylunch.co/ai-consultant-small-business-boston",
  areaServed: { "@type": "State", name: "Massachusetts" },
  provider: {
    "@type": "Organization",
    name: "Launch by Lunch",
    url: "https://launchbylunch.co",
    address: {
      "@type": "PostalAddress",
      streetAddress: "100 Summer Street",
      addressLocality: "Boston",
      addressRegion: "MA",
      postalCode: "02110",
      addressCountry: "US",
    },
  },
};

export const companyBrainJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI implementation for small business: company brain",
  description: "We build your small business a company brain in Claude: one shared system that knows your people, your tools and how you work. Starts at $15,000.",
  url: "https://launchbylunch.co/company-brain",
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

export const indexJsonLd = {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is AI automation for small business?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "AI automation for small business means using AI, with Claude as a central intelligence layer, to connect the tools you already use (email, calendar, CRM, docs, Slack) so they can talk to each other. Instead of jumping between apps, you get a single pane of glass where AI handles the repetitive work across all of them."
              }
            },
            {
              "@type": "Question",
              "name": "How can a small business owner actually start using AI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Start by picking one or two repetitive workflows (inbox triage, follow-ups, reporting) and let Claude orchestrate them across your existing tools. Because Claude can connect to nearly every tool you already pay for, you don't need to rip anything out. You add an intelligence layer on top that ties them together."
              }
            },
            {
              "@type": "Question",
              "name": "Do I need new software or expensive tools to add AI to my business?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Most small businesses already have what they need. We use Claude as the connective tissue between your existing tools, giving you one place to ask questions, take action, and get work done across email, docs, calendar, CRM, and more, without buying a stack of new software."
              }
            },
            {
              "@type": "Question",
              "name": "What is a single pane of glass for AI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A single pane of glass means one interface, powered by Claude, where you can see and act on information from every tool your business runs on. Instead of context-switching between ten tabs, you ask once and Claude pulls, summarizes, drafts, or executes across all connected systems."
              }
            },
            {
              "@type": "Question",
              "name": "Is AI safe for a small business to adopt?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, when it's set up thoughtfully. We help small business owners adopt AI in a people-first way, with clear guardrails, role-based access, and a phased rollout so your team trusts the system and your data stays protected."
              }
            },
            {
              "@type": "Question",
              "name": "How long does it take to see results from AI automation?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most small businesses see meaningful time savings within the first few weeks. Once Claude is wired into your core tools as a single pane of glass, the repetitive work that used to eat hours, reports, scheduling, follow-ups, gets handled automatically."
              }
            }
          ]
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

