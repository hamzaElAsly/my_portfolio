import { useMemo } from "react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "../common/SectionHeading";
import { skills as allSkills } from "../../data/skills";
import { skillFilters, type SkillFilter } from "../../data/skillFilters";

type SkillsSectionProps = {
  filter: SkillFilter;
  onFilterChange: (filter: SkillFilter) => void;
  reducedMotion: boolean | null;
};

export function SkillsSection({ onFilterChange, filter, reducedMotion}: SkillsSectionProps) {
  const { t } = useTranslation();
  const skills = useMemo(
    () =>allSkills.filter((skill) => filter === "All" || skill.category === filter,),[filter],
  );

  return (
    <section id="skills" className="section-shell section-block">
      <SectionHeading eyebrow="02" title={t("skills.title")} lead={t("skills.lead")}/>
      <div className="filters">
        {skillFilters.map((item) => (
          <button type="button"
            className={filter === item ? "selected" : ""} onClick={() => onFilterChange(item)} key={item} >
            {t(`skills.filters.${item}`)}
          </button>
        ))}
      </div>
      <motion.div layout className="skill-grid">
        {skills.map((skill, index) => (
          <motion.div layout key={skill.name} className="skill-chip" 
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : index * 0.015 }}
          >
            <span className="skill-icon" aria-hidden="true">
              {skill.image ? (<img src={skill.image} alt="" /> ) 
              : skill.devicon ? (<i className={`devicon-${skill.devicon} colored`} />) 
              : ( <span className="skill-fallback">{skill.fallback}</span> )}
            </span>
            <span>{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
