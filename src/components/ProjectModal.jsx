import { useEffect, useRef } from 'react'
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi'

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const dialog = document.querySelector('[role="dialog"]')
        const items = dialog?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        if (!items?.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close project details"><FiX color="black" size={24}/></button>
        <div className="modal-content">
          <p className="eyebrow">{project.category}</p>
          <h2 id="modal-title">{project.title}</h2>
          <p className="modal-lede">{project.shortDescription}</p>
          <div className="modal-detail-grid">
            <section><h3>Overview</h3><p>{project.fullDescription}</p></section>
            <section><h3>Problem</h3><p>{project.problem}</p></section>
            <section><h3>Solution</h3><p>{project.solution}</p></section>
            <section><h3>My contribution</h3><ul>{project.contributions.map((item, i) => <li key={i}>{item}</li>)}</ul></section>
            <section><h3>Key features</h3><ul>{project.features.map((item, i) => <li key={i}>{item}</li>)}</ul></section>
            <section><h3>Technical highlights</h3><p>Add technical highlights</p></section>
          </div>
          <div className="modal-tech"><h3>Technologies & tools</h3><div className="tech-list">{project.technologies.length ? project.technologies.map((tech) => <span key={tech}>{tech}</span>) : <span>Add technologies</span>}</div></div>
          <div className="modal-actions">
            {project.githubUrl ? <a className="button button-primary" href={project.githubUrl} target="_blank" rel="noreferrer"><FiGithub /> View GitHub Repository <FiArrowUpRight /></a> : <span className="button button-disabled">Add GitHub URL</span>}
            {project.demoUrl ? <a className="button button-secondary" href={project.demoUrl} target="_blank" rel="noreferrer">View Live Demo <FiArrowUpRight /></a> : <span className="button button-disabled">Add live demo URL</span>}
          </div>
        </div>
      </article>
    </div>
  )
}

export default ProjectModal
