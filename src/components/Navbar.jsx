import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const { user, switchRole } = useApp();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">SS</span>
          <span>SaltStream</span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`} end>
            Browse
          </NavLink>
          <NavLink
            to="/subscribe"
            className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
          >
            Subscribe
          </NavLink>
          {user.role === "creator" && (
            <NavLink
              to="/studio"
              className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
            >
              Creator Studio
            </NavLink>
          )}

          <div className="role-switch" role="group" aria-label="Demo role switcher">
            <button
              type="button"
              className={user.role === "viewer" ? "is-active" : ""}
              onClick={() => switchRole("viewer")}
            >
              Viewer
            </button>
            <button
              type="button"
              className={user.role === "creator" ? "is-active" : ""}
              onClick={() => switchRole("creator")}
            >
              Creator
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
