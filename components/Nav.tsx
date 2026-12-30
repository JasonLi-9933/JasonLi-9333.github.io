import Link from "next/link";

export default function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav-mark" aria-label="Home">
        JL
      </Link>
      <nav>
        <Link href="/projects/">Projects</Link>
        <Link href="/work/">Work</Link>
        <Link href="/blog/">Blog</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
