function Navbar() {
  return (
    <nav
      style={{
        height: "60px",
        backgroundColor: "#2563eb",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        fontSize: "20px",
        fontWeight: "bold",
      }}
    >
      <div>TaskForge</div>

      <div>
        Welcome, {localStorage.getItem("role")}
      </div>
    </nav>
  );
}

export default Navbar;