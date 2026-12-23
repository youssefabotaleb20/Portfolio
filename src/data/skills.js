// Grouped exactly like the CV's Technical Skills. `layer` ties a group to a
// plate of the stack (see layers.js); groups without one stay neutral.
export const SKILL_GROUPS = [
  { group: 'Languages', skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'PHP', 'SQL', 'C#', 'HTML5', 'CSS3'] },
  { group: 'Frontend', layer: 'frontend', skills: ['React', 'Next.js', 'Astro', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'React Router', 'TanStack Query', 'Vite', 'Responsive design', 'Right-to-left and multilingual sites (i18next)', 'SEO', 'Web performance', 'Accessibility'] },
  { group: 'Backend', layer: 'backend', skills: ['Node.js', 'Express', 'Django', 'FastAPI', 'ASP.NET Core', 'REST APIs', 'OpenAPI and Swagger', 'Authentication (JWT, bcrypt, OAuth, cookie sessions)', 'API security (Helmet, rate limiting, Zod)', 'WebSockets', 'Serverless functions', 'Stripe payments', 'Transactional email'] },
  { group: 'Databases', layer: 'data', skills: ['MySQL', 'MongoDB and MongoDB Atlas', 'SQL Server', 'TiDB Cloud', 'Django ORM', 'Mongoose'] },
  { group: 'Cloud and DevOps', layer: 'cloud', skills: ['Docker', 'Docker Compose', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Scheduled jobs (cron)', 'Uptime monitoring', 'Vercel', 'GitHub Pages'] },
  { group: 'AI and data', layer: 'ai', skills: ['Claude and OpenAI APIs', 'Tool use', 'Model Context Protocol (MCP) servers', 'Prompt engineering', 'AI chatbots', 'Generative AI', 'Pandas', 'NumPy', 'Data visualisation'] },
  { group: 'Testing and practice', skills: ['Vitest', 'pytest', 'PHPUnit', 'Supertest', 'React Testing Library', 'Playwright end-to-end tests', 'API mocking (MSW)', 'ESLint', 'Ruff', 'Git and GitHub', 'Agile and Scrum', 'Software development life cycle'] },
  { group: 'Design', skills: ['UI/UX design', 'Figma', 'Sketch'] },
  { group: 'Also familiar with', skills: ['React Native (iOS and Android)', 'Swift and Xcode', 'Java', 'Flask', 'Microservices', 'Red Hat OpenShift', 'Istio', 'IBM Cloud', 'IBM Watson', 'Firebase', 'Render'] },
]

// Services offered. `projects` lists project ids that show the service.
export const SERVICES = [
  { name: 'Web apps', layer: 'frontend', line: 'Fast, responsive React and Next.js sites and web apps.', projects: ['united-group', 'taskflow', 'lumen', 'essence', 'pulsar'] },
  { name: 'Backend and APIs', layer: 'backend', line: 'Node.js, Python and PHP backends, documented REST APIs and databases.', projects: ['taskflow', 'cedar', 'quill', 'united-group'] },
  { name: 'Deployment and DevOps', layer: 'cloud', line: 'Docker, Kubernetes, CI/CD with GitHub Actions, and Vercel hosting.', projects: ['cedar', 'taskflow', 'lumen'] },
  { name: 'AI features', layer: 'ai', line: 'Chatbots and LLM features built on the Claude and OpenAI APIs.', projects: ['quill'] },
]
