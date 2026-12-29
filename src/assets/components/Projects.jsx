const projects = [
  {
    name: 'Adventure Portfolio (this project)',
    description: 'An interactive, game-styled portfolio built with React and Vite.',
    stack: 'React, Vite, CSS'
  },
  {
    name: 'Project Two',
    description: 'Replace this with a real project name and a one-line description of what it does.',
    stack: 'Add your tech stack here'
  },
  {
    name: 'Project Three',
    description: 'Replace this with another project, ideally with a live link or repo below.',
    stack: 'Add your tech stack here'
  }
];



function Projects() {
  return (
    <div className="section-content">
      <p className="eyebrow">Projects Castle</p>
      <h2>Quest Rewards</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span className="project-stack">{project.stack}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
