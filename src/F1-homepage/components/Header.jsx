import { Link, NavLink, useLocation } from "react-router-dom";

// Home 안의 섹션(About, Technology, Gallery)은 해시로, Teams는 별도 페이지로 이동
export default function Header() {
  const { pathname, hash } = useLocation();
  const onHome = pathname === "/";

  const anchor = (id, label) => (
    <li>
      <Link to={`/#${id}`} className={onHome && hash === `#${id}` ? "active" : ""}>
        {label}
      </Link>
    </li>
  );

  return (
    <header>
      <nav className="navbar">
        <h1 className="logo"><Link to="/">F1 Fan Page</Link></h1>
        <ul className="nav-menu">
          {anchor("about", "About F1")}
          <li><NavLink to="/teams">Teams</NavLink></li>
          {anchor("technology", "Technology")}
          {anchor("gallery", "Gallery")}
        </ul>
      </nav>
    </header>
  );
}
