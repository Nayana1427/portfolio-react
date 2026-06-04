function About() {
  return (
    <section id="about"
      style={{
        background: "#111",
        color: "white",
        padding: "100px 20px"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#38bdf8",
          fontSize: "2.8rem",
          marginBottom: "20px"
        }}
      >
        About Me
      </h2>

      <p
        style={{
          maxWidth: "900px",
          margin: "auto",
          textAlign: "center",
          lineHeight: "1.8",
          color: "#d1d5db",
          fontSize: "1.1rem"
        }}
      >
        I am a Computer Science Engineering student passionate about
        Web Development and Data Analytics. I enjoy building modern,
        responsive web applications and transforming data into meaningful
        insights that help solve real-world problems.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "60px auto 0"
        }}
      >
        <div
          style={{
            background: "#1a1a1a",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            border: "1px solid #222"
          }}
        >
          <div style={{ fontSize: "3rem" }}>🎓</div>
          <h3>Education</h3>
          <p>
            Computer Science Engineering Student
            focused on software development and analytics.
          </p>
        </div>

        <div
          style={{
            background: "#1a1a1a",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            border: "1px solid #222"
          }}
        >
          <div style={{ fontSize: "3rem" }}>💻</div>
          <h3>Web Development</h3>
          <p>
            Building responsive websites using HTML,
            CSS, JavaScript and React.
          </p>
        </div>

        <div
          style={{
            background: "#1a1a1a",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            border: "1px solid #222"
          }}
        >
          <div style={{ fontSize: "3rem" }}>📊</div>
          <h3>Data Analytics</h3>
          <p>
            Working with Python, SQL, Excel and
            Power BI to extract insights from data.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;