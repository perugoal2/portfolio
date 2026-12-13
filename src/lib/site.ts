const normalizedBasePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

export const withBasePath = (url: string): string => {
  if (!url) {
    return url;
  }

  if (/^(?:[a-z]+:)?\/\//i.test(url) || url.startsWith("data:") || url.startsWith("mailto:") || url.startsWith("tel:") || url.startsWith("#")) {
    return url;
  }

  if (!url.startsWith("/")) {
    return url;
  }

  if (!normalizedBasePath) {
    return url;
  }

  if (url === normalizedBasePath || url.startsWith(`${normalizedBasePath}/`)) {
    return url;
  }

  return `${normalizedBasePath}${url}`;
};

export const siteProfile = {
  name: "Peru N",
  headline: "Application Security Architect · AI Agent Security · Platform Engineering",
  summary:
    "I threat-model and secure applications, Kubernetes platforms and AI agents, and I build the tooling that makes security findings actionable for engineers. CISSP · CKA · 13 years from full-stack to platform security.",
  githubUrl: "https://github.com/perugoal2",
  featuredRepoUrl: "https://github.com/perugoal2/Agentic-Kubernetes-IaC-Security-Reviewer",
  linkedinUrl: "https://www.linkedin.com/in/peru-n-placeholder/",
  email: "peru.n.placeholder@example.com",
  emailUrl: "mailto:peru.n.placeholder@example.com",
  contactLabel: "",
};

/* ------------------------------------------------------------------ *
 *  Categorical domain system — color encodes which practice domain a
 *  piece of work belongs to. Cobalt(signal)=Cloud, jade=Product/AI,
 *  violet=Security. Class strings are literal so Tailwind detects them.
 * ------------------------------------------------------------------ */

export type DomainId = "cloud" | "product" | "security";

type Domain = {
  id: DomainId;
  label: string;
  /** readable text color on ink (WCAG AA) */
  text: string;
  /** solid swatch / marker color */
  dot: string;
};

export const domains: Record<DomainId, Domain> = {
  cloud: { id: "cloud", label: "Cloud", text: "text-cobalt-soft", dot: "bg-cobalt" },
  product: { id: "product", label: "Product · AI", text: "text-jade", dot: "bg-jade" },
  security: { id: "security", label: "Security", text: "text-violet-soft", dot: "bg-violet" },
};

/** Derive a domain from a primary label (first tag / category). */
export const domainOf = (primaryLabel: string): Domain => {
  const l = primaryLabel.toLowerCase();
  if (/secur|threat|detection|devsecops|\bsoc\b/.test(l)) return domains.security;
  if (/cloud|platform|landing|govern|infra|pipeline|\bdata\b/.test(l)) return domains.cloud;
  return domains.product; // ai / product / software architecture
};

export const homeHighlights: {
  value: string;
  label: string;
  detail: string;
  domain: DomainId;
}[] = [
  {
    value: "01",
    label: "AppSec & threat modelling",
    detail: "STRIDE plus business-logic and agentic threat models, trust boundaries, and controls that live in code rather than in prompts.",
    domain: "security",
  },
  {
    value: "02",
    label: "AI agent & LLM security",
    detail: "Grounded outputs gated by schemas, prompt-injection defences, tool authorisation, and abuse and cost controls for public AI APIs.",
    domain: "security",
  },
  {
    value: "03",
    label: "Platform & DevSecOps",
    detail: "Kubernetes and IaC security review, pipeline guardrails, and reliability tooling with measured evaluation.",
    domain: "cloud",
  },
];
