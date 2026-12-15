import { BookOpen, House, PenLine } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

type NavBarProps = {
  postCount: number;
};

function NavBar({ postCount }: NavBarProps) {
  const navigation = [
    { to: "/", label: "Home", icon: House, end: true },
    { to: "/posts", label: "All stories", icon: BookOpen, end: false },
  ];

  return (
    <>
      <aside className="sidebar">
        <Link className="brand" to="/" aria-label="Mono Journal home">
          <span className="brand-mark">M.</span>
          <span className="brand-name">mono<span>journal</span></span>
        </Link>

        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              end={end}
              key={to}
              to={to}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
              {label === "All stories" && <span className="nav-count">{String(postCount).padStart(2, "0")}</span>}
            </NavLink>
          ))}
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            to="/create-post"
          >
            <PenLine size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>Write a story</span>
          </NavLink>
        </nav>

        <div className="sidebar-note">
          <span className="sidebar-note-mark">01 / 04</span>
          <p>Good thoughts deserve a little room.</p>
          <Link to="/create-post">Start writing <span aria-hidden="true">↗</span></Link>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-row">
            <span className="avatar profile-avatar" aria-hidden="true">YO</span>
            <span className="profile-copy"><strong>Your account</strong><small>Personal space</small></span>
            <span className="profile-menu" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
            end={end}
            key={to}
            to={to}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{label === "All stories" ? "Stories" : label}</span>
          </NavLink>
        ))}
        <NavLink
          className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
          to="/create-post"
        >
          <PenLine size={19} aria-hidden="true" />
          <span>Write</span>
        </NavLink>
      </nav>
    </>
  );
}

export default NavBar;
