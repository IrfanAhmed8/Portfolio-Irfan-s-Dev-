
import { FiArrowUpRight } from 'react-icons/fi'

function AboutExperience() {
  return (
    <>
      <section id="about" className="section about-section">
        <div className="about-label">
          <p className="eyebrow">A little about me</p>
          <span className="about-number">01 — ABOUT</span>
        </div>

        <div className="about-content">
          <h2>Curiosity is where good engineering begins.</h2>

          <div className="about-body">
            <p>
              I’m a Computer Science undergraduate interested in Artificial
              Intelligence, Machine Learning, AI Software Development, and
              Software Engineering.
            </p>
            <p>
              I enjoy building scalable systems, optimizing performance,
              and designing solutions that remain reliable as they grow.
              I’m especially interested in system design, distributed
              systems, and the challenges of latency, scalability, and
              efficiency.
            </p>
          </div>

          <a className="inline-link" href="#skills">
            Explore my toolkit <FiArrowUpRight />
          </a>

          <div className="about-facts">
            <div>
              <span>01</span>
              <strong>Think in systems</strong>
              <small>Scalability, reliability, performance</small>
            </div>
            <div>
              <span>02</span>
              <strong>Build with curiosity</strong>
              <small>Learning through real projects</small>
            </div>
            <div>
              <span>03</span>
              <strong>Focus on what matters</strong>
              <small>Useful, considered software</small>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="section-heading">
          <p className="eyebrow">The path so far</p>
          <h2>Experience & education.</h2>
          <p>My academic journey and professional experience.</p>
        </div>

        <div className="timeline">

          {/* Education */}
          <article className="timeline-item">
            <span className="timeline-marker" />

            <div className="timeline-meta">
              <span>Education</span>
              <span>2023 – 2027 (Expected)</span>
            </div>

            <h3>Bachelor of Engineering in Computer Science</h3>
            <p>Don Bosco Institute of Technology, Mumbai</p>

            <span className="timeline-placeholder">
              CGPA: 8.67 / 10.0
            </span>
          </article>

          {/* Professional Experience */}
          <article className="timeline-item">
            <span className="timeline-marker" />

            <div className="timeline-meta">
              <span>Professional Experience</span>
              <span>Dec 2025 – Jan 2026</span>
            </div>

            <h3>Full Stack Developer Intern</h3>
            <p>DekNek3D</p>

            <div className="timeline-placeholder">
              <ul>
                <li>
                  Developed and deployed 2+ scalable REST APIs using
                  Node.js and Express.js for automated file-processing
                  workflows.
                </li>
                <li>
                  Optimized backend processing pipelines for large 3D
                  file transformations, improving processing time and
                  throughput.
                </li>
                <li>
                  Worked with file transformations involving files
                  up to 100MB.
                </li>
              </ul>
            </div>
          </article>

        </div>

        <a className="inline-link" href="#contact">
          Get in touch <FiArrowUpRight />
        </a>
      </section>
    </>
  )
}

export default AboutExperience
