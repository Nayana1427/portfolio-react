function Hero() {
  return (
    <section
      style={{
        minHeight: "90vh",
        background: "linear-gradient(135deg,#000000,#0a0a0a,#000000)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <div>
        <p
          style={{
            color: "#38bdf8",
            fontSize: "1.2rem",
            marginBottom: "15px"
          }}
        >
          👋 Welcome To My Portfolio
        </p>

        <h1
          style={{
            fontSize: "3.5rem",
            marginBottom: "25px",
            lineHeight: "1.2"
          }}
        >
          Hi, I'm <span style={{ color: "#38bdf8" }}>Nayana D</span>
        </h1>

        <h2
          style={{
  fontSize: "2rem",
  color: "#d1d5db",
  marginBottom: "20px"
}}
        >
          💻 Web Developer | 📊 Data Analyst
        </h2>

        <p
          style={{
            maxWidth: "750px",
            margin: "auto",
            lineHeight: "1.8",
            color: "#cbd5e1",
            fontSize: "1.1rem"
          }}
        >
          Passionate about creating responsive web applications,
          transforming raw data into meaningful insights, and
          solving real-world problems through technology.
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap"
          }}
        >
          <a
            href="#projects"
            style={{
              background: "#38bdf8",
              color: "white",
              padding: "14px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            🚀 View Projects
          </a>

          <a
            href="#contact"
            style={{
              border: "2px solid #38bdf8",
              color: "#38bdf8",
              padding: "14px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            📞 Contact Me
          </a>
        </div>

        <div
          style={{
            marginTop: "50px",
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap"
          }}
        >
          <div>
            <h2 style={{ color: "#38bdf8" }}>3</h2>
            <p>Projects</p>
          </div>

          <div>
            <h2 style={{ color: "#38bdf8" }}>8+</h2>
            <p>Skills</p>
          </div>

          <div>
            <h2 style={{ color: "#38bdf8" }}>100%</h2>
            <p>Learning Mindset</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;