// Questions and answers on the construction page. The page and its search data both read from here.

export const constructionFaqGroups: { title: string; questions: { question: string; answer: string }[] }[] = [
  {
    title: "Getting started",
    questions: [
      { question: "How can a construction company use AI?", answer: "Start with the writing and the looking up. Claude can draft daily reports, owner updates and RFIs, compare bids, and find answers in your own documents. Your people make the decisions." },
      { question: "A few of us already use AI. Do we still need the basics?", answer: "Usually, yes. In nearly every company we work with, a couple of people are far ahead, a couple have never logged in, and everyone else is in between. Claude 101 gets the whole team working the same way. Then the people who are ahead can help decide what to build." },
      { question: "Some of our people don't trust AI. What do you do about that?", answer: "We start there. People can tell us what worries them anonymously, and we talk through what's real and what isn't. Then everyone names a part of the job they'd love to hand off, and we open the laptops and try it." },
      { question: "Should we train the team first, or build first?", answer: "Train first, or do both at once. While your team takes Claude 101, we can be building in the background. Then we come back, get everyone connected and train them on it. If part of your team is ready sooner, we can start with that group." },
      { question: "Should we use Claude, ChatGPT or Copilot?", answer: "We teach and build in Claude. It's what we use to run our own company. If you already use something else, bring it to the first call and we'll talk through whether Claude makes sense for you." },
    ],
  },
  {
    title: "Your software and your data",
    questions: [
      { question: "Can it work with the software we already use?", answer: "Yes. We look at how you use each system, then recommend either a direct connection or working from the reports you export. When we build a connection, we set Claude up to look at the job you're asking about, not every job you have." },
      { question: "Is our bid and job information safe?", answer: "We agree on who can see what before we connect anything, and a person stays in the loop on important work like client emails and financial reports. On Claude's Team plan, Anthropic doesn't train its models on your content by default." },
      { question: "Will everyone be able to see accounting and HR files?", answer: "No. When you connect something like SharePoint, Claude follows the permissions you already have. If someone can't open a folder today, they can't reach it through Claude. In a company brain, you also decide what the whole company sees, what stays with one department and what stays private to each person." },
      { question: "We have a lot of versions of the same document. Which one will Claude use?", answer: "We usually set Claude to use the most recent one. If you'd rather choose, it can show you links to every version it finds." },
      { question: "Do we have to connect our email?", answer: "No. Your company decides what can be connected, and each person signs in to their own accounts. Claude knows more about your jobs with email connected, but some work, like spreadsheets, doesn't need it." },
      { question: "Some of us have our own Claude accounts. Is that a problem?", answer: "It's common. We recommend moving everyone to one company account, and we can help with the move. That way your company controls what's connected, and when one person builds something useful, the whole team can use it." },
    ],
  },
  {
    title: "Training your team",
    questions: [
      { question: "Does our team need any tech experience?", answer: "No. Claude 101 is built for people who are new to AI." },
      { question: "Do superintendents and field crews need this too?", answer: "Superintendents, yes. They can dictate the daily report from a phone. Crew members who don't use a computer for work may not need their own Claude seat. We'll work out the list with you." },
      { question: "Can you train us at our office, around our schedule?", answer: "Yes. If you have a room that fits the group, we'll come to you. We can split people into smaller groups on different days, so you aren't pulling everyone off the job at once. If your leaders can't spare three hours, we can break their session into shorter ones." },
      { question: "What if Claude gets something wrong?", answer: "Sometimes it will. That's why a person checks the work before it goes to an owner, a sub or your books. We also teach your team how to find out why a mistake keeps happening and fix it for everyone." },
      { question: "What happens after the training?", answer: "You pick a champion, someone on your team who takes questions first and brings us the ones they can't answer. If you want more help, monthly support starts at $1,500. When you have a few new hires, we can come back and run Claude 101 again." },
    ],
  },
  {
    title: "Cost and grants",
    questions: [
      { question: "What does it cost?", answer: "The first call is free. Team training starts at $5,000, and larger builds run $15,000 to $50,000. You'll know the price before any work starts. Your Claude seats are separate, and Anthropic bills you for those directly." },
      { question: "Do we pay extra for each system we connect?", answer: "Claude's Team plan includes connectors. If we build one for you, that's a one-time cost in your quote. Some software companies charge for access to your own data, so we'd look at that with you before we build." },
      { question: "Can a grant pay for more than one course?", answer: "It can. In Massachusetts, a General Program grant can run up to two years, so you can plan Claude 101 first and department training after. Plan it all up front, because the General Program won't fund the same topic again for five years after a grant closes. The state makes the final call." },
      { question: "When can grant-funded training start?", answer: "Only after you're approved. For the General Program, that means the grant is awarded and your contract is signed. The state says it generally decides within 60 days. We can plan dates with you while you wait." },
    ],
  },
];

export const constructionFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: constructionFaqGroups.flatMap(({ questions }) =>
    questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  ),
};
