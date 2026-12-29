const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'C++', 'Git', 'Problem Solving'];




function Skills() {
  return (
    <div className="section-content">
      <p className="eyebrow">Skills Dungeon</p>
      <h2>Power Cards</h2>
      <div className="skill-grid">
        {skills.map((skill, index) => (
          <article className="power-card" key={skill}>
            <span>Level {index + 1}</span>
            <h3>{skill}</h3>
            <p>Unlocked through practice, projects, and consistent learning.</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Skills;
