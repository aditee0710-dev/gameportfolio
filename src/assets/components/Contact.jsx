function Contact() {
  return (
    <div className="section-content contact-section">
      <p className="eyebrow">Contact Portal</p>


      
      <h2>Open a Portal</h2>
      <div className="portal-card">
        <a href="mailto:your.email@example.com">your.email@example.com</a>
        <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/your-username" target="_blank" rel="noreferrer">GitHub</a>
        <a className="resume-button" href="/resume.pdf" download>Download Resume</a>
      </div>
    </div>
  );
}

export default Contact;
