import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header className="nav-root">
      <nav className="nav">
        <Link className="brand" to="/">
          Home
        </Link>
        <ul className="nav-list">
          <li><a href="#">About</a></li>
          <li><Link to="/new">News</Link></li>
          <li><Link to="/quiz">Quiz</Link></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
