import { featuredProjects } from '../../../data/projects'
import ProjectCard from '../../common/ProjectCard/ProjectCard'
import Section from '../../common/Section'
import './Projects.css'

/** Featured projects shown as large stacked cards that link to each project page. */
export default function Projects() {
  return (
    <Section
      id="projects"
      label={`Selected work (${featuredProjects.length})`}
      title={
        <>
          Featured <span className="accent">projects</span>
        </>
      }
      intro="Corporate websites, admin panels, and product UI — designed in Figma and carried through to working code."
    >
      <ol className="stack">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={featuredProjects.length}
          />
        ))}
      </ol>
    </Section>
  )
}
