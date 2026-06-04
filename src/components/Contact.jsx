function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: "#111",
        color: "white",
        padding: "100px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "#38bdf8",
          fontSize: "3rem",
          marginBottom: "15px",
        }}
      >
        Contact Me
      </h2>
 
      <p
        style={{
          color: "#94a3b8",
          marginBottom: "50px",
        }}
      >
        Let's connect and build something amazing together.
      </p>

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "#1a1a1a",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h3>📧 Email</h3>
          <a
  href="mailto:dnayum02@gmail.com"
  style={{
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold",
  }}
>
  dnayum02@gmail.com
</a>
        </div>

        <div
          style={{
            background: "#1a1a1a",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h3>🐙 GitHub</h3>
          <a
            href="https://github.com/Nayana1427"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#38bdf8" }}
          >
            github.com/Nayana1427
          </a>
        </div>

        <div
          style={{
            background: "#1a1a1a",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <h3>💼 LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/nayana-d-3089062b0"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#38bdf8" }}
          >
            linkedin.com/in/nayana-d-3089062b0
          </a>
        </div>

        
      </div>
    </section>
  );
}

export default Contact;