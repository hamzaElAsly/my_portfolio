import { BriefcaseBusiness, Globe2, Workflow } from 'lucide-react'

export const projects = [
  { name: 'FlowMaroc', category: 'automation', status: 'done', stack: 'Backend · APIs · AI · Automation', icon: Workflow },
  { name: 'UpYourGrowth', category: 'web', status: 'done', stack: 'Next.js · Prisma · MySQL', icon: Globe2 },
  { name: 'Wolf Uniforms', category: 'ecommerce', status: 'pending', stack: 'WordPress · WooCommerce · PHP · CSS', icon: BriefcaseBusiness },
  { name: 'Bianca Uniforms', category: 'ecommerce', status: 'pending', stack: 'WordPress · WooCommerce', icon: BriefcaseBusiness },
] as const
