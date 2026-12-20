import { getTechnologyIcon } from '../../data/projectTechnologies'

type TechnologyBadgeProps = { technology: string }

export function TechnologyBadge({ technology }: TechnologyBadgeProps) {
  const icon = getTechnologyIcon(technology)

  return (
    <span className="technology-badge">
      {icon?.type === 'image' && <img src={icon.src} alt="" aria-hidden="true" />}
      {icon?.type === 'devicon' && <i className={`devicon-${icon.className} colored`} aria-hidden="true" />}
      <span>{technology}</span>
    </span>
  )
}
