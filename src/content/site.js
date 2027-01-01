export const profile = {
  name: "Umair Naeem",
  email: "umairnaeem148@gmail.com",
  github: "https://github.com/umairnaeem12",
  // Add the full profile address and the links appear in the contact section and footer.
  linkedin: "https://www.linkedin.com/in/umairnaeem21/",
  // Import a portrait and set it here. Until then the hero shows an illustrated character.
  photo: null,
};

// Said one at a time when a visitor clicks the robot.
export const mascotLines = [
  "Hi, I'm Umair's assistant",
  "Umair builds the useful kind of AI",
  "Is your AI stuck? Scroll down",
  "Okay, that tickles",
];

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "process", label: "How I work" },
  { id: "projects", label: "AI projects" },
  { id: "pricing", label: "Pricing" },
  { id: "experience", label: "Experience" },
];

export const hero = {
  title: "AI that",
  // The first ending is the one search engines and screen readers get.
  endings: ["earns its keep", "knows its stuff", "clears the inbox", "asks first"],
  intro: "I build AI assistants, agents and features for businesses, and rescue the projects that got stuck.",
};

// The path a request takes. Each problem below points at the node where it breaks.
export const systemNodes = [
  { name: "Task", detail: "What you need done" },
  { name: "Your data", detail: "Docs, products, records" },
  { name: "Model", detail: "Reads and decides" },
  { name: "Checks", detail: "Tests, limits, access" },
  { name: "Your team", detail: "Uses the result" },
];

// Drives the diagnosis section and the prefilled contact message.
export const problems = [
  {
    id: "start",
    node: 0,
    label: "We don't know where to start",
    cause: 'The idea is usually too broad. "Use AI" is hard to build and impossible to measure.',
    check: "which repeated task costs your team the most hours, and what a correct result looks like.",
    build: "One narrow workflow, used by a few people, with a clear way to tell if it helps.",
  },
  {
    id: "wrong-answers",
    node: 1,
    label: "It gives wrong answers",
    cause: "The model often never sees the right document, so it fills the gap with a guess.",
    check: "what gets retrieved for real questions, before changing the prompt or the model.",
    build: 'Better search over your data, answers that cite sources, and a clear "I don\'t know".',
  },
  {
    id: "stuck",
    node: 3,
    label: "The demo worked, then it stalled",
    cause: "Demos skip logins, messy data, failures and edge cases. Production is made of them.",
    check: "where it breaks with real users and real inputs, and which failures matter most.",
    build: "The missing parts: access control, error handling, logging and a set of test cases.",
  },
  {
    id: "cost",
    node: 2,
    label: "It's slow or costs too much",
    cause: "Every request may be going to the largest model with far more context than it needs.",
    check: "tokens, time and cost for each step, to find the few calls that dominate the bill.",
    build: "Smaller models for simple steps, caching, shorter context and spending limits.",
  },
  {
    id: "unused",
    node: 4,
    label: "Our team doesn't use it",
    cause: "It probably lives in a separate tab, away from where the work happens.",
    check: "how people do the task today, and the moment they stop trusting the output.",
    build: "AI inside the tools they already use, with a person approving the important steps.",
  },
];

export const audiences = [
  {
    icon: "document",
    name: "Professional services",
    who: "Clinics, consultancies, accountants and law firms",
    need: "Staff lose time looking for answers in old files, policies and proposals.",
    start: "An assistant that answers from your documents and shows the source.",
  },
  {
    icon: "bag",
    name: "Online stores",
    who: "Shopify and custom shops with a busy inbox",
    need: "The same order questions arrive all day, and shoppers can't find the right product.",
    start: "An agent that drafts support replies, or search that understands plain words.",
  },
  {
    icon: "app",
    name: "Software companies",
    who: "Teams with a web or mobile app already in use",
    need: "An AI feature worked in the demo, then got stuck before release.",
    start: "A review of what breaks, then the missing parts built into your codebase.",
  },
];

// Keep the source next to the number.
export const marketFact = {
  figure: "42%",
  text: "of companies had given up on most of their AI projects in a 2025 S&P Global survey. Cost, privacy and security were the biggest obstacles.",
  source: "https://www.ciodive.com/news/AI-project-fail-data-SPGlobal/742590/",
  sourceName: "Reported by CIO Dive",
};

export const services = [
  {
    title: "Assistants that know your business",
    description: "Chat and search over your own documents, products and policies, for customers or for staff.",
    points: ["Answers with sources", "Respects who can see what", "Hands over to a person when unsure"],
  },
  {
    title: "Agents that handle repeated work",
    description: "Workflows that read, decide and act across your tools, so people stop copying data between them.",
    points: ["Connects to your existing systems", "Approval before risky actions", "A log of every step"],
  },
  {
    title: "AI features inside your product",
    description: "Language model features added to a web or mobile app you already run, from interface to backend.",
    points: ["Built into your current codebase", "Predictable running costs", "Works when the model is slow or down"],
  },
];

// An example plan. `from` and `to` are weeks, and the whole plan is `planWeeks` long. It should agree with
// the time given for AI Launch in `packages`.
export const planWeeks = 4;

export const steps = [
  {
    title: "Find the real problem",
    description: "We look at the task, the data and what has been tried. If AI is the wrong tool, I'll say so.",
    result: "Written plan",
    from: 0,
    to: 1.25,
    time: "Week 1",
    need: "One call, and access to the data",
  },
  {
    title: "Prove it on your data",
    description: "I build a small version and test it on real examples.",
    result: "Tested version",
    from: 1,
    to: 2.5,
    time: "Weeks 2 and 3",
    need: "Examples marked right or wrong",
  },
  {
    title: "Put it into daily use",
    description: "I add the interface, access control, error handling and monitoring.",
    result: "First release",
    from: 2.25,
    to: 3.6,
    time: "Weeks 3 and 4",
    need: "A few people to use it first",
  },
  {
    title: "Measure and hand over",
    description: "We compare the results with where you started, and your team gets the code and notes.",
    result: "Handover",
    from: 2.8,
    to: 4,
    time: "Weeks 3 and 4",
    need: "Someone to take it over",
  },
];

// A real product, shown from the inside. The question, passage, answer and refusal come from the live demo,
// and the rest describes what the code does. Keep it in step with the sourced-ai repository.
// Each step's `view` picks a renderer in ProjectViews.jsx.
export const liveProject = {
  name: "Sourced AI",
  demo: "https://sourced-ai-xi.vercel.app/demo",
  code: "https://github.com/umairnaeem12/sourced-ai",
};

export const aiProjects = [
  {
    id: "answers",
    name: "It answers from documents",
    kind: "And shows where the answer came from",
    summary: "A customer asks, and the agent answers only from the store's own help documents.",
    steps: [
      {
        title: "A customer asks",
        text: "In their own words. This is a real question from the live demo.",
        view: { type: "chat", from: "Customer", message: "Can I return a kettle I've already used?" },
      },
      {
        title: "It finds the right part",
        text: "It compares meaning, so the question doesn't need the same words as the document.",
        view: {
          type: "document",
          name: "Returns and refunds",
          before: "Small appliances, such as kettles, can be returned within 30 days of delivery. ",
          highlight: "Used items are accepted if undamaged, minus a 10% restocking fee.",
          after: "",
        },
      },
      {
        title: "It answers with the source",
        text: "The customer can open the source and check it. This is the demo's real answer.",
        view: {
          type: "answer",
          message:
            "Yes, you can return a used kettle within 30 days of delivery as long as it is undamaged, though it will be subject to a 10% restocking fee.",
          note: "Source: Returns and refunds",
        },
      },
      {
        title: "It says when it can't",
        text: 'Asked "Do you price match?", it found nothing in the documents, so it didn\'t guess.',
        view: {
          type: "answer",
          message: "I couldn't find that in Pinebrook Supply's help docs, so I won't guess.",
          note: "The customer can ask for a person",
          noteIcon: "person",
        },
      },
    ],
  },
  {
    id: "handoff",
    name: "It hands over to a person",
    kind: "With the whole conversation attached",
    summary: "When the documents aren't enough, the customer reaches your team without starting again.",
    steps: [
      {
        title: "The documents fall short",
        text: "Some questions need a person. The customer can ask for one at any time.",
        view: { type: "chat", from: "Customer", message: "Do you price match?" },
      },
      {
        title: "They ask for a person",
        text: "One short form. The customer doesn't have to explain everything again.",
        view: {
          type: "fields",
          label: "Talk to a person",
          items: [
            { name: "Sent to", value: "The store's team" },
            { name: "Includes", value: "The conversation" },
            { name: "Email", value: "Optional" },
          ],
        },
      },
      {
        title: "The team gets an alert",
        text: "It shows how many questions were asked and how many the agent couldn't answer.",
        view: {
          type: "fields",
          label: "Customer asked for a person",
          items: [
            { name: "Store", value: "Pinebrook Supply" },
            { name: "Reply to", value: "Customer's email" },
            { name: "Questions asked", value: "1" },
            { name: "Not answered", value: "1" },
          ],
        },
      },
      {
        title: "A person takes over",
        text: "The request is saved before any alert goes out, so a failed alert can't lose it.",
        view: {
          type: "calls",
          items: [
            { name: "Save to the team inbox", result: "With the full conversation" },
            { name: "Send the alert", result: "Slack, email or another tool" },
            { name: "Reply to the customer", result: "From the team's own email" },
          ],
        },
      },
    ],
  },
  {
    id: "gaps",
    name: "It shows what's missing",
    kind: "So the answers get better over time",
    summary: "The owner sees which questions the documents don't cover, and fixes them in one place.",
    steps: [
      {
        title: "Every question is saved",
        text: "With its answer and sources, so the owner can check what customers were told.",
        view: {
          type: "fields",
          label: "Saved question",
          items: [
            { name: "Question", value: "Do you price match?" },
            { name: "Answered", value: "No" },
            { name: "Sources", value: "None" },
          ],
        },
      },
      {
        title: "Similar ones are grouped",
        text: "The same question asked in different words counts as one gap.",
        view: {
          type: "calls",
          items: [
            { name: "Compare with earlier gaps", result: "By meaning, not exact words" },
            { name: "Close match", result: "Joins that group" },
            { name: "No close match", result: "Starts a new group" },
          ],
        },
      },
      {
        title: "The owner adds a document",
        text: "No developer needed. The agent can use it from the next question.",
        view: {
          type: "fields",
          label: "Add a document",
          items: [
            { name: "How", value: "Upload or paste" },
            { name: "Files", value: "PDF, text, Markdown" },
            { name: "Size", value: "Up to 2 MB" },
          ],
        },
      },
      {
        title: "The gap is closed",
        text: "If customers still ask and get no answer, the report points it out.",
        view: {
          type: "calls",
          items: [
            { name: "Mark the document as written", result: "The owner tracks what is done" },
            { name: "Keep watching the question", result: "Flagged if it's asked again" },
          ],
        },
      },
    ],
  },
];

// Real jobs, confirmed by the owner. `problem` and `work` are facts about the client; `approach` is how
// I work in general. Add numbers only when the owner has them.
export const clientWork = [
  {
    icon: "invoice",
    client: "A business with a high AI bill",
    title: "Made an AI model cheaper to run",
    problem: "Their AI model cost too much to keep running.",
    work: "I worked on the setup and brought the cost down.",
    approach: "I measure the cost of each step first, then start with the few that use most of the budget.",
  },
  {
    icon: "flow",
    client: "A hair transplant doctor",
    title: "Built AI agents for a medical practice",
    problem: "The doctor wanted AI agents for the practice.",
    work: "I built the agents for them.",
    approach: "I keep a log of every step, and a person approves anything risky before it happens.",
  },
];

// Prices are in US dollars. The owner sets them; change them only here.
export const freeCheck = {
  name: "Free AI check",
  text: "Tell me what you wanted the AI to do and what happens now. I'll reply with the likely cause and what I'd fix first.",
};

export const packages = [
  {
    name: "AI Rescue",
    bestFor: "You have an AI project that is wrong, slow or stuck.",
    price: "$500",
    time: "Usually 1 to 2 weeks",
    includes: [
      "Tests on your real questions and data",
      "The cause, explained in plain words",
      "The most important problem fixed",
      "A ranked list of what to do next",
    ],
  },
  {
    name: "AI Launch",
    bestFor: "You want one assistant, agent or AI feature in daily use.",
    price: "$1,000",
    time: "Usually 3 to 5 weeks",
    includes: [
      "One workflow, built end to end",
      "Connected to your data and tools",
      "Access control, limits and logging",
      "Test cases, code and notes handed over",
    ],
  },
  {
    name: "AI Care",
    bestFor: "Your AI is live and you want it to stay accurate.",
    price: "$350",
    per: "a month",
    time: "Cancel any month",
    includes: [
      "Monthly check of answers and failures",
      "Running costs reviewed",
      "Small fixes and content updates",
      "Help by email",
    ],
  },
];

// The choices in the contact form. `starter` is placed in the message box for the visitor to complete.
export const topics = [
  {
    name: "Free AI check",
    starter: "Hi Umair, I'd like the free AI check.\n\nWhat we wanted the AI to do: \n\nWhat happens now: ",
  },
  ...packages.map(({ name }) => ({
    name,
    starter: `Hi Umair, I'm interested in ${name}.\n\nOur business: \n\nWhat we need: `,
  })),
  { name: "Something else", starter: "" },
];

export const nextSteps = [
  { icon: "chat", title: "You write a few sentences", text: "No technical words or documents needed." },
  {
    icon: "search",
    title: "I look at the problem",
    text: "I reply by email with the likely cause and what I'd fix first.",
  },
  { icon: "check", title: "You decide", text: "If we work together, you get a fixed price in writing first." },
];

export const faqs = [
  {
    question: 'Why do the prices say "from"?',
    answer:
      "Each price covers a small, clear job. More systems, more data or stricter rules take longer. You get a fixed price in writing before any work starts.",
  },
  {
    question: "What will it cost to run?",
    answer:
      "The AI model and hosting are paid from your own accounts, so you see every charge. I estimate the monthly cost before we build and set spending limits.",
  },
  {
    question: "Does our data need to be tidy first?",
    answer:
      "No. We start with the documents or records that matter for one task. If something is missing or out of date, I'll show you what to fix.",
  },
  {
    question: "What happens to our private data?",
    answer:
      "We agree which data the AI may see before I connect anything. The system stays in your accounts, and people only get answers from files they are allowed to open.",
  },
  {
    question: "What if the AI gives a wrong answer?",
    answer:
      "It will sometimes. That's why I test it on real examples, show sources, let it say \"I don't know\" and keep a person in charge of risky actions.",
  },
  {
    question: "What if AI isn't the right answer for us?",
    answer:
      "Then I'll tell you in the free check. Sometimes a simple form or a normal automation does the job for less.",
  },
  {
    question: "Who owns the code?",
    answer: "You do, once the work is paid for. Your team gets the code, the test cases and notes on how it works.",
  },
];

export const skills = [
  "AI agents",
  "RAG",
  "Chatbots",
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "MongoDB",
  "Redux Toolkit",
  "Tailwind CSS",
  "Shopify",
  "Firebase",
];

// Newest first. `work` lists what each job involved; `icon` is a name from LineIcon.jsx.
export const experience = [
  {
    company: "Jinnbyte",
    role: "AI engineer",
    dates: "Jan 2024 to present",
    summary: "I build AI into web and mobile products, from the first idea to the version people use every day.",
    work: [
      { icon: "chat", text: "Chatbots that answer from company data" },
      { icon: "flow", text: "Agents that automate repeated work" },
      { icon: "app", text: "AI features inside existing apps" },
    ],
  },
  {
    company: "VulcanTech",
    role: "Full-stack developer",
    dates: "Mar 2023 to Dec 2023",
    summary: "Web applications in React and Next.js, from the interface through to the backend.",
    work: [
      { icon: "browser", text: "React and Next.js web apps" },
      { icon: "tool", text: "Frontend and backend work" },
    ],
  },
  {
    company: "Lime Technologies",
    role: "Mobile and web developer",
    dates: "2020 to Feb 2023",
    summary: "Mobile apps for Android and iOS, and web apps, built with designers and product managers.",
    work: [
      { icon: "phone", text: "Android and iOS apps in React Native" },
      { icon: "browser", text: "Web apps" },
    ],
  },
];

// Real client quotes only, in the client's own words and with their permission.
// Add { quote, name, role, company } and the section appears.
export const testimonials = [];
