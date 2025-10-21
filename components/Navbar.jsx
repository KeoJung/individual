import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">🌸 HyeJi</div>
      <ul className="nav-links">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/projects">Projects</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
        <li>
          <a
            href="https://github.com/exampleuser"
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            GitHub
          </a>
        </li>
      </ul>
    </nav>
  );
}
