// All portfolio content in one place — edit here, components update automatically

export const NAV_LINKS = [
  { label: 'about',      href: '#about'      },
  { label: 'stack',      href: '#skills'     },
  { label: 'career',     href: '#career'     },
  { label: 'education',  href: '#education'  },
  { label: 'projects',   href: '#projects'   },
  { label: 'contact-me', href: '#contact'    },
]

export const TYPING_ROLES = [
  'Backend Developer',
  'Problem Solver',
  'API & Database Tinkerer',
]

export const SOCIAL = {
  github:   'https://github.com/Tulsi-patel-19',
  linkedin: 'https://www.linkedin.com/in/tulsi-patel-4007a9317/',
  email:    'ptulsi1957@gmail.com',
}

export const TECH_STRIP = [
  { label: 'C++',         badge: '#00599C' },
  { label: 'JavaScript',  badge: '#f7df1e', ink: '#21172B' },
  { label: 'Python',      badge: '#3776AB' },
  { label: 'Node.js',     badge: '#539E43' },
  { label: 'Express.js',  badge: '#444' },
  { label: 'React.js',    badge: '#61DAFB', ink: '#21172B' },
  { label: 'MongoDB',     badge: '#47A248' },
  { label: 'Git',         badge: '#F05032' },
  { label: 'GitHub',      badge: '#181717' },
]

export const ABOUT_FOCUS = [
  'backend development',
  'REST APIs',
  'database integration',
  'application logic',
  'problem-solving',
  'learning by building',
]

export const SKILLS = [
  {
    num: '01',
    label: 'languages',
    tags: ['C++', 'C', 'JavaScript', 'Python'],
  },
  {
    num: '02',
    label: 'backend',
    tags: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    num: '03',
    label: 'frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    num: '04',
    label: 'database',
    tags: ['MongoDB', 'SQL', 'Mongoose'],
  },
  {
    num: '05',
    label: 'tools',
    tags: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
  {
    num: '06',
    label: 'cs foundations',
    tags: ['DSA', 'DBMS', 'Operating Systems'],
  },
]

export const EDUCATION = [
  {
    when:   '2024 — 2028',
    degree: 'B.Tech, Information Technology',
    where:  'MBIT, CVM University',
    detail: 'CGPA: 9.49',
  },
  {
    when:   'class 12',
    degree: 'Higher Secondary',
    where:  '',
    detail: '84.6%',
  },
  {
    when:   'class 10',
    degree: 'Secondary School',
    where:  '',
    detail: '90.50%',
  },
]

export const PROJECTS = [
  {
    num:   '01',
    title: 'API Performance Lab',
    desc:  'A workbench for testing APIs end to end. Send requests to endpoints, monitor response times, and observe an in-memory caching layer with HIT/MISS tracking. Every call is persisted as API history in MongoDB for later inspection.',
    tags:  ['Node.js', 'Express.js', 'MongoDB', 'Axios', 'React.js'],
    // demo:  null,   // replace with live URL when available
    repo: 'https://github.com/Tulsi-patel-19/api-testing',
  },
  {
    num:   '02',
    title: 'GenAI Interview Preparation Platform',
    desc:  'A personalized interview preparation platform powered by AI. Integrates the Groq API for generation, with JWT-based authentication and bcrypt.js password hashing protecting user accounts.',
    tags:  ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Groq API', 'JWT', 'bcrypt.js'],
    // demo:  null,
    repo: 'https://github.com/Tulsi-patel-19/Gen-AI-project',
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'ODDO Hackathon @ GECT 2026',
    desc:  'Selected for the ODDO Hackathon at GECT 2026.',
  },
  {
    title: 'WIE ILS',
    desc:  'Participated in WIE ILS.',
  },
]
