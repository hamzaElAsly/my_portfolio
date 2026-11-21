type SectionHeadingProps = {
  eyebrow: string
  title: string
  lead?: string
}

export function SectionHeading({ eyebrow, title, lead }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="eyebrow">{eyebrow} / <span>{title}</span></div>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  )
}
