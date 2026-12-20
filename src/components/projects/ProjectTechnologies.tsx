import { getSortedTechnologies } from '../../data/projectTechnologies'
import { TechnologyBadge } from './TechnologyBadge'

type ProjectTechnologiesProps = { technologies: readonly string[]; limit?: number }

export function ProjectTechnologies({ technologies, limit }: ProjectTechnologiesProps) {
  const sortedTechnologies = getSortedTechnologies(technologies)
  const visibleTechnologies = limit === undefined ? sortedTechnologies : sortedTechnologies.slice(0, limit)

  return (
    <div className="project-stack">
      {visibleTechnologies.map(technology => <TechnologyBadge key={technology} technology={technology} />)}
    </div>
  )
}
