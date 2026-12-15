import { FaAws, FaCss3Alt, FaDocker, FaGitAlt, FaHtml5, FaJava, FaNodeJs, FaPython, FaReact } from 'react-icons/fa'
import { SiCplusplus, SiExpress, SiJavascript, SiMongodb, SiMysql, SiPostman, SiSpringboot, SiTailwindcss } from 'react-icons/si'

const groups = [
  { title: 'Programming languages', note: 'The building blocks', items: [['Java', FaJava], ['Python', FaPython], ['C++', SiCplusplus], ['JavaScript', SiJavascript]] },
  { title: 'Frontend development', note: 'Interfaces & experiences', items: [['React.js', FaReact], ['HTML', FaHtml5], ['CSS', FaCss3Alt], ['Tailwind CSS', SiTailwindcss]] },
  { title: 'Backend development', note: 'Services & application logic', items: [['Spring Boot', SiSpringboot], ['Node.js', FaNodeJs], ['Express.js', SiExpress]] },
  { title: 'AI & machine learning', note: 'Areas of interest', items: [['AI', null], ['Machine learning', null], ['YOLOv8', null], ['RAG', null]] },
  { title: 'Databases', note: 'Data & persistence', items: [['MySQL', SiMysql], ['MongoDB', SiMongodb]] },
  { title: 'Tools & technologies', note: 'Build, test & ship', items: [['Git', FaGitAlt], ['Docker', FaDocker], ['AWS', FaAws], ['Postman', SiPostman]] },
]

function Skills() {
  return <section id="skills" className="section skills-section"><div className="section-heading"><p className="eyebrow">My toolkit</p><h2>Tools for turning ideas into systems.</h2><p>A growing set of technologies I use and explore across software and AI.</p></div><div className="skill-groups">{groups.map((group, index) => <article className="skill-group" key={group.title}><div className="skill-group-heading"><span>0{index + 1}</span><div><h3>{group.title}</h3><p>{group.note}</p></div></div><div className="skill-items">{group.items.map(([name, Icon]) => <span className="skill-item" key={name}>{Icon ? <Icon aria-hidden="true" /> : <span className="skill-placeholder-icon" aria-hidden="true">✳</span>}{name}</span>)}</div></article>)}</div></section>
}

export default Skills
