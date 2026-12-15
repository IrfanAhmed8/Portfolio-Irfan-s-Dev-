import { FiArrowDownRight, FiGithub, FiLinkedin } from 'react-icons/fi'

function HeroSection() {
  return (
    <section id="home" className="hero section">
      <div className="hero-main">
        <div className="hero-content">
          <div className="availability"><span className="status-dot" /> Final-year Computer Science student</div>
          <p className="hero-intro">Curious by nature. Engineer by practice.</p>
          <h1>Building thoughtful<br className="hero-break" />{' '}software for an <span>intelligent</span> world<span className="hero-period">.</span></h1>
          
          
        </div>
        <div className="hero-art" role="img" aria-label="Decorative illustration representing AI, machine learning and systems"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" /><div className="art-core"><span>IA</span><small>IDEAS → SYSTEMS</small></div><span className="art-node node-one">AI</span><span className="art-node node-two">SYSTEMS</span><span className="art-node node-three">ML</span><span className="art-caption">A mind for the<br />big picture.</span><span className="art-index">01 / 05</span></div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  )
}

export default HeroSection
