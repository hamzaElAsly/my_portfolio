import { ArrowUp, BrainCircuit, Code2, Database, Globe2, Workflow, Wrench } from 'lucide-react'

export const services = [
  { id: 'web', icon: Code2 },
  { id: 'saas', icon: Database },
  { id: 'ai', icon: BrainCircuit },
  { id: 'automation', icon: Workflow },
  { id: 'commerce', icon: Globe2 },
  { id: 'backend', icon: Wrench },
  { id: 'maintenance', icon: ArrowUp },
] as const
