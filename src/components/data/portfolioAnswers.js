export function answerPortfolio(question, projects) {
  const q = question
    .toLowerCase()
    .replace(/[^a-z0-9+#. ]/g, " ")
    .trim();
  if (
    /\b(salary|age|married|phone|notice|available|availability|rate|visa)\b/.test(
      q,
    )
  )
    return {
      text: "That detail isn't in this portfolio. Please contact Rishav directly for an up-to-date answer.",
      href: "#contact",
      label: "Contact Rishav",
    };
  if (/\b(aws|s3|storage|uploads)\b/.test(q))
    return {
      text: "Rishav worked on résumé upload flows with AWS S3 and the AWS SDK, including signed upload URLs and upload-limit fixes to support controlled document access.",
      href: "#experience",
      label: "See file-storage experience",
    };
  if (/\b(openai|ai|gpt|prompts)\b/.test(q))
    return {
      text: "Rishav worked on OpenAI-powered assessment question generation and prompt refinement, with API calls and configuration handled in the Node.js backend. This portfolio guide itself uses curated answers.",
      href: "#experience",
      label: "See AI integration experience",
    };
  if (/\b(rbac|permissions|authorization|tenant)\b/.test(q))
    return {
      text: "Rishav worked on role-based permissions, tenant-aware access checks and email/SMS module authorization, using Node.js, Express, TypeScript and Prisma-backed data.",
      href: "#experience",
      label: "See access-control experience",
    };
  if (
    /\b(redis|bullmq|queue|queues|worker|workers|bulk)\b/.test(q) ||
    /email.*campaign|campaign.*email/.test(q)
  )
    return {
      text: "Rishav worked on bulk email campaign processing with Redis-backed BullMQ queues and workers, including retry handling, per-recipient engagement tracking and campaign credit workflows.",
      href: "#experience",
      label: "See campaign and queue work",
    };
  if (
    /\b(prisma|database|databases)\b/.test(q) &&
    /\b(experience|work|used|use)\b/.test(q)
  )
    return {
      text: "Rishav uses Prisma and SQL-backed data models in campaign and recruitment APIs, including campaign updates, subscription access and credit-deduction workflows.",
      href: "#experience",
      label: "See database experience",
    };
  if (/\b(contact|email|reach|hire|hiring)\b/.test(q))
    return {
      text: "You can reach Rishav at rishavjaiswal864@gmail.com, or use the contact section to discuss a role or a project.",
      href: "#contact",
      label: "Open contact details",
    };
  if (/\b(resume|cv)\b/.test(q))
    return {
      text: "The résumé download is in the introduction. The experience section covers his current product work.",
      href: "#home",
      label: "Go to résumé",
    };
  const words = q
    .split(/\s+/)
    .filter(
      (w) =>
        w.length > 2 &&
        ![
          "what",
          "does",
          "have",
          "with",
          "about",
          "tell",
          "your",
          "rishav",
          "built",
          "build",
          "project",
          "projects",
          "show",
          "work",
          "that",
          "which",
          "the",
          "and",
          "his",
          "how",
          "used",
          "use",
          "can",
        ].includes(w),
    );
  const ranked = projects
    .map((p) => ({
      p,
      score: words.reduce(
        (n, w) =>
          n +
          (`${p.title} ${p.technologies.join(" ")}`.toLowerCase().includes(w)
            ? 2
            : p.description.toLowerCase().includes(w)
              ? 1
              : 0),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
  if (
    ranked[0]?.score > 0 &&
    !/\b(experience|job|employer|company|career|tools|stack|skills)\b/.test(q)
  ) {
    const p = ranked[0].p;
    return {
      text: `${p.title}: ${p.description} Tools include ${p.technologies.slice(0, 5).join(", ")}.`,
      href: p.source,
      label: "Explore the source",
    };
  }
  if (
    /\b(experience|job|employer|company|career|ishvara|recruitment|campaign|professional)\b/.test(
      q,
    )
  )
    return {
      text: "Rishav is a Fullstack Developer at Ishvara Tech (April 2025–present). His work includes recruitment workflows, campaign automation, lead management and tenant-aware permissions. He connects React interfaces with Node.js APIs and database-backed workflows. Earlier, he interned at Prep Labs in 2023.",
      href: "#experience",
      label: "Explore experience",
    };
  if (
    /\b(tools|stack|skills|technologies|technology|react|backend|frontend)\b/.test(
      q,
    )
  )
    return {
      text: "His toolkit includes React, Next.js and TypeScript for interfaces; Node.js, Express and Socket.IO for systems; and PostgreSQL, MongoDB, MySQL and Prisma for data. See the projects for specific combinations.",
      href: "#skills",
      label: "See the toolkit",
    };
  if (/\b(project|projects|built|building|portfolio)\b/.test(q))
    return {
      text: "Explore KhaoPio, a restaurant POS; a real-time collaboration dashboard; a Pokémon explorer; and a drag-and-drop UI builder. Ask about one by name or try a technology such as Socket.IO.",
      href: "#project",
      label: "Browse projects",
    };
  if (/\b(hello|hi|hey|yourself|who|about)\b/.test(q))
    return {
      text: "Rishav Jaiswal is a full-stack developer based in Bhubaneswar, India. He builds web products from interface to API, works on SaaS products at Ishvara Tech, and explores ideas through personal projects.",
      href: "#experience",
      label: "Get to know his work",
    };
  return {
    text: "I couldn't find a reliable answer in the portfolio. Try asking about Rishav's experience, tech stack, KhaoPio, or how to contact him.",
    href: "#contact",
    label: "Ask Rishav directly",
  };
}
