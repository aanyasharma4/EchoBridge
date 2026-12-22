function Navbar() {
  const navigation = [
    { name: "Communication", link: "#communication" },
    { name: "Community", link: "#community" },
    { name: "Courses", link: "#courses" },
    { name: "Opportunity", link: "#opportunity" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand */}
        <a href="#home" className="brand">
          <div className="brand-logo">E</div>

          <div>
            <h1>EchoBridge</h1>
            <p>Connect. Communicate. Grow.</p>
          </div>
        </a>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="nav-links">
          {navigation.map((item) => (
            <a key={item.name} href={item.link}>
              {item.name}
            </a>
          ))}
        </nav>

        {/* Profile and accessibility */}
        <div className="nav-actions">
          <button className="accessibility-button">
            Accessibility
          </button>

          <button className="profile-button" aria-label="Open profile">
            Profile
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;