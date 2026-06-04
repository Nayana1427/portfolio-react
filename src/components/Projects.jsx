function Projects() {
  const projects = [
    {
      icon: "🏨",
      title: "Hotel Menu Website",
      tech: "HTML • CSS • JavaScript",
      status: "Completed",
      description:
        "Responsive restaurant menu website with modern UI and smooth user experience.",
    },
    {
      icon: "📊",
      title: "Energy Analysis",
      tech: "Python • Pandas • Matplotlib",
      status: "Completed",
      description:
        "Data analytics project that extracts insights and visualizes energy consumption patterns.",
    },
    {
      icon: "💻",
      title: "FSD Final Project",
      tech: "React • JavaScript",
      status: "Completed",
      description:
        "Full stack project demonstrating frontend development and problem-solving skills.",
    },
  ];

  return (
    <section
      id="projects"
      style={{
        background: "#000",
        color: "white",
        padding: "100px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "3rem",
          color: "#38bdf8",
          marginBottom: "15px",
        }}
      >
        Featured Projects
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          marginBottom: "60px",
          fontSize: "1.1rem",
        }}
      >
        Projects showcasing my web development and data analytics skills.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              background:
                "linear-gradient(145deg, #0f172a, #111827)",
              borderRadius: "25px",
              padding: "30px",
              border: "1px solid rgba(56,189,248,0.25)",
              boxShadow:
                "0 0 20px rgba(56,189,248,0.15)",
              transition: "all 0.4s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px) scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 0 35px rgba(56,189,248,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(56,189,248,0.15)";
            }}
          >
            <div
              style={{
                fontSize: "3.5rem",
                marginBottom: "15px",
              }}
            >
              {project.icon}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <h3
                style={{
                  color: "#38bdf8",
                  fontSize: "1.5rem",
                  margin: 0,
                }}
              >
                {project.title}
              </h3>

              <span
                style={{
                  background:
                    project.status === "Completed"
                      ? "#16a34a"
                      : "#f59e0b",
                  padding: "5px 10px",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                }}
              >
                {project.status}
              </span>
            </div>

            <div
              style={{
                display: "inline-block",
                padding: "8px 14px",
                background: "#1e293b",
                borderRadius: "20px",
                color: "#38bdf8",
                fontSize: "0.9rem",
                marginBottom: "18px",
              }}
            >
              {project.tech}
            </div>

            <p
              style={{
                color: "#d1d5db",
                lineHeight: "1.8",
                marginBottom: "20px",
              }}
            >
              {project.description}
            </p>

            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "15px",
                color: "#94a3b8",
                fontSize: "0.9rem",
              }}
            >
              ⭐ Modern Design <br />
              🚀 Responsive Layout <br />
              💡 Real-world Project
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;