import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'

const contacts = [
  { label: 'Email', value: 'jafriirfan37@gmail.com', href: 'mailto:jafriirfan37@gmail.com', Icon: FiMail },
  { label: 'LinkedIn', value: 'Connect professionally', href: 'https://www.linkedin.com/in/irfan-ahmed-jafri-9937a9288/', Icon: FiLinkedin },
  { label: 'GitHub', value: 'IrfanAhmed8', href: 'https://github.com/IrfanAhmed8', Icon: FiGithub },
  { label: 'Phone', value: '8424097584', href: 'tel:8424097584', Icon: FiPhone },
]

function Contact() {
  return <section id="contact" className="section contact-section"><div className="contact-panel"><div className="contact-copy"><p className="eyebrow">The next conversation</p><h2>Let’s make<br />something <span>matter.</span></h2><p>Open to connecting with people building useful, thoughtful technology. Have a project or opportunity in mind? I’d be glad to hear from you.</p><a className="button button-primary" href="mailto:jafriirfan37@gmail.com">Start a conversation <FiArrowUpRight /></a></div><div className="contact-list">{contacts.map(({ label, value, href, Icon }) => <a className="contact-link" key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}><span className="contact-icon"><Icon /></span><span><small>{label}</small><strong>{value}</strong></span><FiArrowUpRight className="contact-arrow" /></a>)}</div></div></section>
}

export default Contact
