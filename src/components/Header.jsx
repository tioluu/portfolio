import Link from "next/link";

export default function Header() {
  return (
    <header>
      <Link href="/">&gt;_ tolu.</Link>
      <nav>
        <Link href="/">About</Link>
        <Link href="/work">Work</Link>
        <Link href="/off-the-clock">Off the clock</Link>
      </nav>
    </header>
  );
}
