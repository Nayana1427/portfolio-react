function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 8%",
        background: "#0a0a0a",
        borderBottom: "1px solid #1f1f1f",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >
      <h2
        style={{
          color: "#38bdf8",
          fontSize: "1.8rem",
          cursor: "pointer"
        }}
      >
        Nayana D
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px"
        }}
      >
        <a href="#about" style={linkStyle}>👩 About</a>
        <a href="#skills" style={linkStyle}>⚡ Skills</a>
        <a href="#projects" style={linkStyle}>💼 Projects</a>
        <a href="#contact" style={linkStyle}>📞 Contact</a>
      
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  transition: "0.3s"
};

export default Navbar;