const experience = [
  {
    role: 'Your Role / Internship Title',
    place: 'Company or Organization',
    time: '2024 - Present',
    detail: 'Replace this with a short summary of what you built, learned, or shipped.'
  },

  
  {
    role: 'Freelance / Personal Projects',
    place: 'Self-directed',
    time: '2023 - 2024',
    detail: 'Replace this with notable projects, hackathons, or open-source contributions.'
  }
];



function Experience() {
  return (
    <div className="section-content">
      <p className="eyebrow">Experience Mountain</p>
      <h2>Journey So Far</h2>
      <div className="timeline">
        {experience.map((item) => (
          <article key={item.role} className="timeline-item">
            <span className="timeline-time">{item.time}</span>
            <h3>{item.role}</h3>
            <p className="timeline-place">{item.place}</p>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Experience;
