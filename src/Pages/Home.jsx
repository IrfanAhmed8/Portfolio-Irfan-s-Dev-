import { useEffect } from 'react'
import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi'
import TopBar from '../components/topBar'
import HeroSection from '../components/HeroSection'
import Project from '../components/Project'
import Skills from '../components/skills'
import Contact from '../components/contact'
import AboutExperience from '../components/AboutExperience'

function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll('main > section')
    if (!('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
    sections.forEach((section, index) => {
      section.classList.add('reveal-on-scroll')
      if (index === 0) section.classList.add('is-visible')
      else observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return <div className="site-shell"><TopBar /><main><HeroSection /><AboutExperience /><Skills /><Project /><Contact /></main><footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">IA</span><span>Irfan Ahmed</span></a><span>Curious by nature. Engineer by practice.</span><div className="footer-links"><a href="https://github.com/IrfanAhmed8" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a><a href="https://www.linkedin.com/in/irfan-ahmed-jafri-9937a9288/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a><a href="#home" aria-label="Back to top"><FiArrowUpRight /></a></div><small>© {new Date().getFullYear()} Irfan Ahmed</small></footer></div>
}

export default Home
