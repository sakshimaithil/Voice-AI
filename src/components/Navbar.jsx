import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🎧 Voice AI</div>

      <ul className="nav-links">
        <li>Features</li>
        <li>How It Works</li>
        <li>Use Cases</li>
        <li>Get Started</li>
      </ul>

      <button className="dashboard-btn">Dashboard</button>
    </nav>
  );
}

export default Navbar;
