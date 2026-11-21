export const skillFilters = ['All', 'Frontend', 'Backend', 'Databases', 'Tools & DevOps', 'AI & Data'] as const
export type SkillFilter = typeof skillFilters[number]
