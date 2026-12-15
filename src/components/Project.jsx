import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data/projects'
import ProjectModal from './ProjectModal'

function Project() {
  const [selectedProject, setSelectedProject] = useState(null)
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading"><p className="eyebrow">Project work</p><h2>Projects with a point of view.</h2><p>A selection of things I have built and explored. Open a project for the details.</p></div>
      <div className="project-orbit" aria-label="Interactive orbital project showcase">
        <div className="orbit-path orbit-path-outer" aria-hidden="true" />
        <div className="orbit-path orbit-path-inner" aria-hidden="true" />
        <div className="orbit-center"><span className="orbit-center-mark">IA</span><small>SELECTED WORK</small><span>Ideas into<br />working systems</span></div>
        {projects.map((project, index) => (
          <button className={`orbit-node orbit-node-${index + 1}`} key={project.id} onClick={() => setSelectedProject(project)} aria-label={`View details for ${project.title}`}>
            <span className="orbit-node-top"><span className="orbit-node-index">0{index + 1}</span><span className="project-category">{project.category}</span></span>
            <span className="orbit-node-title">{project.title}<FiArrowUpRight /></span>
            <span className="project-description">{project.shortDescription}</span>
            <span className="orbit-node-indicator" aria-hidden="true" />
          </button>
        ))}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}

export default Project
