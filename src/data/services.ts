import { BrainCircuit, Code2, Database, Layers3, ShoppingCart, Workflow, Wrench } from 'lucide-react'

export const services = [
  { id: 'web', icon: Code2 },
  { id: 'saas', icon: Layers3 },
  { id: 'ai', icon: BrainCircuit },
  { id: 'automation', icon: Workflow },
  { id: 'commerce', icon: ShoppingCart },
  { id: 'backend', icon: Database },
  { id: 'maintenance', icon: Wrench },
] as const
