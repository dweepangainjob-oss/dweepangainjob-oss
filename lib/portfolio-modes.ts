type PortfolioModeConfig = {
  label: string
  summary: string
  projectSlugs?: readonly string[]
  skillCategories?: readonly string[]
}

export const portfolioModes = {
  default: {
    label: 'default',
    summary: 'Balanced portfolio view for general browsing.',
  },
  recruiter: {
    label: 'recruiter',
    summary: 'Highlights impact, selected projects, skills, and contact details.',
  },
  developer: {
    label: 'developer',
    summary: 'Emphasizes engineering depth, stack, and project architecture.',
  },
  'ai-engineer': {
    label: 'ai-engineer',
    summary: 'Focuses on AI, machine learning, NLP, LLMs, and multi-agent projects.',
    projectSlugs: [
      'ai-crm-pim-platform',
      'ai-powered-resume-analyzer',
      'medical-report-analyzer',
      'ai-council-multi-agent-orchestration-system',
      'smart-tire-analyzer',
    ],
    skillCategories: [
      'Programming Languages',
      'Artificial Intelligence & Machine Learning',
      'AI Frameworks & Platforms',
    ],
  },
  'full-stack': {
    label: 'full-stack',
    summary: 'Focuses on full-stack applications, APIs, databases, and deployment.',
    projectSlugs: [
      'ai-crm-pim-platform',
      'ai-powered-resume-analyzer',
      'medical-report-analyzer',
      'ai-council-multi-agent-orchestration-system',
      'secure-chat-application',
      'smart-tire-analyzer',
    ],
    skillCategories: [
      'Programming Languages',
      'Backend Development',
      'Frontend Development',
      'Databases',
      'Cloud & DevOps',
    ],
  },
} satisfies Record<string, PortfolioModeConfig>

export type PortfolioMode = keyof typeof portfolioModes

export const modeNames = Object.keys(portfolioModes) as PortfolioMode[]

export const MODE_STORAGE_KEY = 'portfolio-mode'

export function isPortfolioMode(value: string): value is PortfolioMode {
  return Object.hasOwn(portfolioModes, value)
}

export function getModeMeta(mode: PortfolioMode) {
  return portfolioModes[mode]
}

export function getProjectsForMode<T extends { slug: string }>(projects: T[], mode: PortfolioMode) {
  const config = portfolioModes[mode]
  const slugs = 'projectSlugs' in config ? config.projectSlugs : undefined
  return slugs ? projects.filter((project) => slugs.includes(project.slug)) : projects
}

export function getSkillsForMode<T extends { category: string }>(skills: T[], mode: PortfolioMode) {
  const config = portfolioModes[mode]
  const categories = 'skillCategories' in config ? config.skillCategories : undefined
  return categories ? skills.filter((group) => categories.includes(group.category)) : skills
}