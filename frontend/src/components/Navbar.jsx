import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", end: true },
  { to: "/events", label: "Events" },
  { to: "/registrations", label: "Registrations" },
];

function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink className="brand" to="/" aria-label="Campusly dashboard">
          <span className="brand-mark" aria-hidden="true">
            C
          </span>
          <span className="brand-name">
            campusly<span>.</span>
          </span>
        </NavLink>

        <nav className="main-nav" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav-link${isActive ? " nav-link-active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <NavLink className="topbar-action" to="/registrations">
          <span aria-hidden="true">+</span>
          Register student
        </NavLink>
      </div>
    </header>
  );
}

export default Navbar;
