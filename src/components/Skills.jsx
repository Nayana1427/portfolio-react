function Skills() {
  const skills = [
    { icon: "🌐", name: "HTML" },
    { icon: "🎨", name: "CSS" },
    { icon: "⚡", name: "JavaScript" },
    { icon: "⚛️", name: "React" },
    { icon: "🐍", name: "Python" },
    { icon: "🗄️", name: "SQL" },
    { icon: "📊", name: "Excel" },
    { icon: "📈", name: "Power BI" },
    { icon: "🚀", name: "Git & GitHub" }
  ];

  return (
    <section
      id="skills"
      style={{
        background: "#000",
        color: "white",
        padding: "80px 20px"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#38bdf8",
          marginBottom: "50px",
          fontSize: "2.5rem"
        }}
      >
        My Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "25px",
          maxWidth: "1000px",
          margin: "auto"
        }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            style={{
              background: "#111",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              border: "1px solid #222",
              boxShadow: "0 0 15px rgba(56,189,248,0.15)",
              cursor: "pointer"
            }}
          >
            <div
              style={{
                fontSize: "3rem",
                marginBottom: "15px"
              }}
            >
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;