import { useState } from "react";
import "./Header.css";
import { profile } from "../../data/profile";
import { Contact } from "../Contact/Contact";

const navLinks = [
  { label: "Home", href: "#home", modifier: "home" },
  { label: "Skills", href: "#skills", modifier: "skills" },
  { label: "Projects", href: "#projects", modifier: "projects" },
  { label: "Contact", href: "#contact", modifier: "contact" },
];

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6h16M4 12h16M4 18h16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="header">
      <a className="header__brand" href="#home" onClick={closeMenu}>
        {profile.name}
      </a>
      <button
        className="header__toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="header-nav"
        aria-label="Toggle navigation menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
      <nav
        id="header-nav"
        className={`header__nav${isOpen ? " header__nav_open" : ""}`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            className={`header__link header__link_${link.modifier}`}
            href={link.href}
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <div className="header__contact">
          <Contact />
        </div>
      </nav>
    </header>
  );
}
