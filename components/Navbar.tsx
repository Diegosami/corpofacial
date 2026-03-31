"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const WA = `https://wa.me/573234288406?text=${encodeURIComponent("Hola CorpoFacial, quiero agendar una cita")}`;

const navLinks = [
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Academia",     href: "#academia" },
  { label: "Insumos",      href: "#insumos" },
  { label: "Testimonios",  href: "#testimonios" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const close = () => setMenuOpen(false);
      window.addEventListener("scroll", close, { passive: true });
      return () => window.removeEventListener("scroll", close);
    }
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled || menuOpen ? "rgba(253,242,244,0.96)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,132,142,0.15)" : "1px solid transparent",
        boxShadow: scrolled ? "0 2px 20px rgba(201,132,142,0.08)" : "none",
      }}>
      <div className="max-w-7xl mx-auto px-6 md:px-14 flex items-center justify-between" style={{ height: "4.5rem" }}>

        <div className="flex-shrink-0" style={{ background: "#fff", borderRadius: "10px", padding: "6px 12px" }}>
          <div className="relative w-36 h-12">
            <Image src="/logo.png" alt="CorpoFacial" fill className="object-contain" sizes="144px" priority />
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href}
              className="f-sans cursor-pointer transition-colors duration-200"
              style={{ fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--text-muted)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--rose-dark)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href={WA} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex btn btn-rose"
          style={{ padding: "0.6rem 1.5rem", fontSize: "0.62rem" }}>
          Agendar cita
        </a>

        <button onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex justify-center items-center w-10 h-10 cursor-pointer"
          aria-label={menuOpen ? "Cerrar" : "Menú"}
          style={{ background: "none", border: "none" }}>
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="var(--rose)" strokeWidth="1.5" strokeLinecap="round">
              <line x1="4" y1="4" x2="16" y2="16"/><line x1="16" y1="4" x2="4" y2="16"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="var(--rose)" strokeWidth="1.5" strokeLinecap="round">
              <line x1="2" y1="5" x2="18" y2="5"/><line x1="2" y1="10" x2="18" y2="10"/><line x1="2" y1="15" x2="14" y2="15"/>
            </svg>
          )}
        </button>
      </div>

      <div className="md:hidden overflow-hidden" style={{
        maxHeight: menuOpen ? "400px" : "0",
        opacity: menuOpen ? 1 : 0,
        transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease",
      }}>
        <nav className="flex flex-col px-6 pb-6 pt-2 gap-1">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}
              className="f-sans py-3"
              style={{ fontSize: "0.8rem", color: "var(--text-body)", textDecoration: "none",
                borderBottom: "1px solid rgba(201,132,142,0.1)" }}>
              {item.label}
            </a>
          ))}
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="btn btn-rose mt-4" style={{ padding: "0.75rem 1.6rem", fontSize: "0.7rem" }}>
            Agendar cita
          </a>
        </nav>
      </div>
    </header>
  );
}
