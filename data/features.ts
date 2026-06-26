export interface Feature {
  id:          string;
  title:       string;
  description: string;
  icon:        string;
  badge?:      string;
  stat?:       string;
  statLabel?:  string;
}

export const FEATURES: Feature[] = [
  {
    id:          "ai-agents",
    title:       "AI Agents",
    description:
      "Deploy fully autonomous agents that reason, plan, and execute multi-step tasks end-to-end — no human in the loop required.",
    icon:        "🤖",
    badge:       "Core",
    stat:        "10×",
    statLabel:   "faster execution",
  },
  {
    id:          "workflow-automation",
    title:       "Workflow Automation",
    description:
      "Connect 500+ apps with smart triggers, conditional branches, and retry logic. Build in minutes, not months.",
    icon:        "⚡",
    badge:       "Popular",
    stat:        "500+",
    statLabel:   "integrations",
  },
  {
    id:          "predictive-analytics",
    title:       "Predictive Analytics",
    description:
      "AI-powered dashboards surface insights before they become problems — forecasting, anomaly detection, and root-cause analysis.",
    icon:        "📊",
    badge:       "New",
    stat:        "99.2%",
    statLabel:   "accuracy",
  },
  {
    id:          "enterprise-security",
    title:       "Enterprise Security",
    description:
      "SOC 2 Type II · GDPR · HIPAA ready. End-to-end encryption, SSO, RBAC, and full audit trails out of the box.",
    icon:        "🔒",
    stat:        "SOC 2",
    statLabel:   "Type II certified",
  },
];

export const TRUSTED_COMPANIES = [
  { name: "Microsoft", icon: "⊞" },
  { name: "Google",    icon: "◉" },
  { name: "OpenAI",    icon: "◎" },
  { name: "AWS",       icon: "⬡" },
  { name: "Notion",    icon: "▣" },
  { name: "Stripe",    icon: "⊛" },
];

export const TESTIMONIALS = [
  {
    id:      1,
    name:    "Sarah Chen",
    role:    "CTO",
    company: "Microsoft",
    avatar:  "SC",
    hue:     210,
    stars:   5,
    quote:
      "NeuronFlow cut our operational overhead by 63% in Q1. The AI agents handle what used to require an entire ops team — and they do it faster.",
  },
  {
    id:      2,
    name:    "James Okafor",
    role:    "VP Engineering",
    company: "Stripe",
    avatar:  "JO",
    hue:     155,
    stars:   5,
    quote:
      "We went from two-week deployment cycles to same-day automation. NeuronFlow is the infrastructure layer every AI-first company needs.",
  },
  {
    id:      3,
    name:    "Priya Sharma",
    role:    "Head of Operations",
    company: "Shopify",
    avatar:  "PS",
    hue:     35,
    stars:   5,
    quote:
      "The workflow automation alone saved us 400 hours a month. ROI was immediate, and the platform keeps improving week over week.",
  },
];

export const FAQ_ITEMS = [
  {
    id:       "pricing",
    question: "How does pricing work?",
    answer:
      "We use a simple per-seat model. Choose your plan, select your currency (USD, INR, or EUR), and toggle between monthly or annual billing. Annual plans save you 20%. No hidden fees — what you see is what you pay.",
  },
  {
    id:       "cancel",
    question: "Can I cancel at any time?",
    answer:
      "Yes. Monthly plans can be cancelled anytime with no penalty. Annual plans can be cancelled within 30 days of billing for a pro-rated refund. We earn your business every month.",
  },
  {
    id:       "security",
    question: "How do you handle security and compliance?",
    answer:
      "NeuronFlow is SOC 2 Type II certified, GDPR compliant, and HIPAA-ready. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Enterprise customers get SSO, RBAC, audit logs, and dedicated security reviews.",
  },
  {
    id:       "integrations",
    question: "What integrations are available?",
    answer:
      "We ship 500+ native integrations including Salesforce, HubSpot, Slack, Jira, Notion, GitHub, AWS, GCP, Azure, and more. A REST API, webhooks, and a custom integration builder cover anything not in our catalog.",
  },
  {
    id:       "migration",
    question: "How long does onboarding take?",
    answer:
      "Most teams are live within one business day. Our onboarding wizard walks you through connecting your first data source and deploying your first AI agent — no engineering required for standard use-cases.",
  },
];
