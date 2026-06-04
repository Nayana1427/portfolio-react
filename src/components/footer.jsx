function Footer() {
  return (
    <footer
      style={{
        background: "#000",
        color: "#94a3b8",
        textAlign: "center",
        padding: "30px",
        borderTop: "1px solid #1f2937",
      }}
    >
      <p>
        © 2025 Nayana D | Web Developer & Data Analyst
      </p>

      <div
        style={{
          marginTop: "15px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <a
          href="https://github.com/Nayana1427"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#38bdf8", textDecoration: "none" }}
        >
          GitHub
        </a>

        <a
          href="mailto:dnayum02@gmail.com"
          style={{ color: "#38bdf8", textDecoration: "none" }}
        >
          Email
        </a>
      </div>
    </footer>
  );
}

export default Footer;