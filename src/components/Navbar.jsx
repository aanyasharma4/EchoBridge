import AccessibilityMenu from "./AccessibilityMenu";
import { Link } from "react-router-dom";

function Navbar() {
  const navigation = [
    { name: "Communication", link: "/communication" },
    { name: "Community", link: "/community" },
    { name: "Courses", link: "/courses" },
    { name: "Opportunity", link: "/opportunity" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="brand">
          <div className="brand-logo">E</div>

          <div>
            <h1>EchoBridge</h1>
            <p>Connect. Communicate. Grow.</p>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="nav-links">
          {navigation.map((item) => (
            <Link key={item.name} to={item.link}>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <AccessibilityMenu />

          <Link to="/login" className="profile-button">
            Profile
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;