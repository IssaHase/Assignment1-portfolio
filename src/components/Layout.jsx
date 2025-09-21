import { Link, Outlet } from "react-router-dom";
import logo from "../assets/logo.svg";

<img src={logo} alt="Logo" className="logo" />

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <h1 className="site-title">My Portfolio</h1>

        <nav className="navbar">
          <img src={logo} alt="Site logo" className="logo" />
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
