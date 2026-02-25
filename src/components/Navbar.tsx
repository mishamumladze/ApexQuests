"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/activities", label: "Activities" },
  { href: "/socials", label: "Socials" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .nav-pill {
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 0.9rem;
          padding: 8px 20px;
          border-radius: 999px;
          transition: background 0.2s, color 0.2s, transform 0.15s;
          position: relative;
          letter-spacing: 0.01em;
        }
        .nav-pill:hover {
          transform: translateY(-2px);
        }
        .nav-pill.active {
          background: #FF5C1A;
          color: #fff;
        }
        .nav-pill:not(.active):hover {
          background: rgba(255,92,26,0.1);
          color: #FF5C1A;
        }
        .nav-pill:not(.active) {
          color: #1a1a2e;
        }
        .navbar-container {
          transition: all 0.3s ease;
        }
        .navbar-container.scrolled {
          background: rgba(255,252,245,0.95);
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 30px rgba(0,0,0,0.08);
        }
        .book-btn {
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 0.9rem;
          padding: 10px 24px;
          border-radius: 999px;
          background: #FF5C1A;
          color: white;
          transition: transform 0.2s, box-shadow 0.2s;
          letter-spacing: 0.02em;
          box-shadow: 0 4px 14px rgba(255,92,26,0.35);
        }
        .book-btn:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 8px 20px rgba(255,92,26,0.45);
        }
        .logo-text {
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 1.4rem;
          color: #1a1a2e;
          letter-spacing: -0.03em;
        }
        .logo-text span {
          color: #FF5C1A;
        }
        .hamburger-line {
          display: block;
          width: 22px;
          height: 2.5px;
          background: #1a1a2e;
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        .mobile-menu {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: #FFFCF5;
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          transform: translateY(-100%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mobile-menu.open {
          transform: translateY(0);
        }
        .mobile-nav-link {
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 2.5rem;
          color: #1a1a2e;
          transition: color 0.2s;
        }
        .mobile-nav-link:hover, .mobile-nav-link.active {
          color: #FF5C1A;
        }
        .close-btn {
          position: absolute;
          top: 24px;
          right: 24px;
          font-size: 2rem;
          color: #1a1a2e;
          cursor: pointer;
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
        }
      `}</style>

      <nav
        className={`navbar-container fixed top-0 left-0 right-0 z-50 ${scrolled ? "scrolled" : ""}`}
        style={{ padding: "12px 24px" }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="logo-text flex items-center gap-2">
            <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16" fill="#FF5C1A" opacity="0.12" />
              <path d="M8 26 L18 8 L28 26" fill="none" stroke="#FF5C1A" strokeWidth="2.5" strokeLinejoin="round"/>
              <path d="M13 20 L18 12 L23 20" fill="#FF5C1A" opacity="0.5"/>
            </svg>
            Apex<span>Quests</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-pill ${pathname === l.href ? "active" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link href="/activities" className="book-btn hidden md:inline-block">
            Book Now ✦
          </Link>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`mobile-nav-link ${pathname === l.href ? "active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <Link href="/activities" className="book-btn mt-6" onClick={() => setMenuOpen(false)}>
          Book Now ✦
        </Link>
      </div>
    </>
  );
}