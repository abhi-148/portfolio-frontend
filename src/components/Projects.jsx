import "./Projects.css";

const projects = [
  {
    title: "Employee Leave Management System",
    description:
      "Role-based employee leave management system with React frontend and Node.js APIs, reducing manual leave tracking by 60%.",
    tech: ["React JS", "JavaScript", "Node.js", "API"],
    image: "/leave-management.png",
    live: "https://leave-management-sepia.vercel.app/",
    github: "",
  },
  {
    title: "UP Student AI Copilot",
    description:
      "AI-powered assistant platform for students providing academic guidance with React JS frontend and API integration.",
    tech: ["React JS", "JavaScript", "Node.js", "API"],
    image: "/up-student-ai.png",
    live: "https://musical-centaur-0a5066.netlify.app/",
    github: "",
  },
  {
    title: "AI Clinic",
    description:
      "AI-based clinic management system built using React JS with Node.js backend APIs.",
    tech: ["React JS", "JavaScript", "Node.js", "API"],
    image: "/ai-clinic.png",
    live: "https://wondrous-flan-dac653.netlify.app/",
    github: "",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">Projects</h2>
      <p className="projects-subtitle">
        Selected full-stack projects built using React JS, Node.js and modern APIs
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn live-btn"
                >
                  Live
                </a>

                <a
                  href={project.github || "#"}
                  className={`btn github-btn ${
                    project.github === "" ? "disabled" : ""
                  }`}
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
