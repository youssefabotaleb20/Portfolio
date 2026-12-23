// ─── Personal info ────────────────────────────────────────────
// Single source of truth for everything about Youssef. Mirrors the CV.

const base = import.meta.env.BASE_URL

export const ME = {
  name:      'Youssef Abotaleb',
  firstName: 'Youssef',
  lastName:  'Abotaleb',
  role:      'Full-stack software developer',
  focus:     'Web, cloud and AI applications',
  city:      'Cairo, Egypt',
  photo:     `${base}me.webp`,
  cv:        `${base}Youssef_Abotaleb_CV.pdf`,

  intro:
    'I build web, cloud and AI applications for clients worldwide, from the first screen to the last deploy.',

  // The CV's professional summary, in the first person.
  summary: [
    'I take web products from first design to live deployment. I work mainly in React, Next.js and TypeScript on the frontend, with Node.js, Python (Django, FastAPI) and PHP behind it.',
    'My freelance client work includes a live Arabic and English corporate website and an internal staff platform. My own products cover SaaS billing, clinic booking and document question answering with the Claude and OpenAI APIs, and they ship with automated tests, CI/CD and written documentation.',
  ],

  experience: [
    {
      title: 'Freelance full-stack developer',
      scope: 'Web, cloud and AI',
      org:   'Self-employed (Upwork, Fiverr, direct clients)',
      when:  '2024 to present',
      points: [
        "Corporate website, United Group for Financial Consultations (unitedgroupeg.com). Built and launched the firm's Arabic and English site, then redesigned it with right-to-left layouts, scroll animation, bilingual SEO and automatic deployment. Astro, React, GSAP, PHP, MySQL, GitHub Actions.",
        'Staff task platform, United Group (built, awaiting launch). Designed and built an internal Arabic-first app with role-based permissions, recurring tasks, calendar, workload reports and email alerts. Audited it for security and accessibility and fixed the findings before launch. React, TypeScript, PHP, MySQL, PHPUnit, Playwright, PWA.',
        'Handles projects end to end: scoping with the client, UI/UX design, frontend, backend, database, deployment and handover documentation.',
      ],
    },
  ],

  education: [
    {
      title: 'Computer Science and Engineering',
      org:   'German University in Cairo (GUC), third year of five, expected graduation summer 2029',
    },
    {
      title: 'IBM Full Stack Software Developer Professional Certificate',
      org:   'IBM via Coursera',
      note:  'React, Node.js, Python with Flask and Django, Docker, Kubernetes, OpenShift, microservices and serverless, with a full-stack capstone project.',
    },
  ],

  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
  ],

  // ─── Contact & social links ────────────────────────────────
  email:    'youssef.mohamed9666@gmail.com',
  github:   'https://github.com/youssefabotaleb20',
  linkedin: 'https://www.linkedin.com/in/youssef-abotaleb-996a7528a',
  upwork:   'https://www.upwork.com/freelancers/~0182b696a1456d9faa?mp_source=share',
  fiverr:   'https://www.fiverr.com/s/LdZ90ej',
}
