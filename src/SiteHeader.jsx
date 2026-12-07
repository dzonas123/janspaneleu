import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { gsap } from "gsap";

const labels = {
  cs: ["Práce", "O mně", "Kontakt"],
  en: ["Work", "About", "Contact"],
  de: ["Arbeiten", "Über mich", "Kontakt"],
};
const languages = {
  cs: { label: "Čeština", flag: "flag-cz.svg" },
  en: { label: "English", flag: "flag-gb.svg" },
  de: { label: "Deutsch", flag: "flag-de.svg" },
};

export function SiteHeader({ locale = "cs", onLocaleChange, home = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 961px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = Array.from(navRef.current?.querySelectorAll("button") || [], (button) => {
        const x = gsap.quickTo(button, "x", { duration: 0.45, ease: "power3.out" });
        const y = gsap.quickTo(button, "y", { duration: 0.45, ease: "power3.out" });
        const move = (event) => {
          const bounds = button.getBoundingClientRect();
          x((event.clientX - bounds.left - bounds.width / 2) * 0.14);
          y((event.clientY - bounds.top - bounds.height / 2) * 0.14);
        };
        const reset = () => { x(0); y(0); };
        button.addEventListener("pointermove", move, { passive: true });
        button.addEventListener("pointerleave", reset);
        button.addEventListener("pointercancel", reset);
        return () => {
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", reset);
          button.removeEventListener("pointercancel", reset);
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!home || !window.location.hash) return;
    const target = decodeURIComponent(window.location.hash.slice(1));
    const timer = window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "instant" }), 100);
    return () => window.clearTimeout(timer);
  }, [home]);

  const goTo = (target) => {
    setMenuOpen(false);
    setLocaleOpen(false);
    if (!home) {
      window.location.assign(`/#${target}`);
      return;
    }
    document.getElementById(target)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const language = languages[locale] || languages.cs;
  return <header className="site-header">
    <button className="brand" onClick={() => goTo("top")} aria-label="Přejít na začátek">SPANEL</button>
    <nav ref={navRef} className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Hlavní navigace">
      {["projects", "why", "contact"].map((target, index) => <button key={target} onClick={() => goTo(target)}>{(labels[locale] || labels.cs)[index]}</button>)}
    </nav>
    <div className="header-actions"><div className="locale-switcher">
      <button className="locale-current" onClick={() => setLocaleOpen((open) => !open)} aria-expanded={localeOpen} aria-label="Vybrat jazyk"><img src={`/assets/${language.flag}`} alt="" /><span>{locale.toUpperCase()}</span><FiChevronDown aria-hidden="true" /></button>
      {localeOpen && <div className="locale-menu" role="menu">{Object.entries(languages).map(([code, option]) => <button key={code} className={code === locale ? "selected" : ""} onClick={() => { onLocaleChange?.(code); setLocaleOpen(false); }} role="menuitem"><img src={`/assets/${option.flag}`} alt="" />{option.label}</button>)}</div>}
    </div></div>
    <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Zavřít navigaci" : "Otevřít navigaci"} aria-expanded={menuOpen}>{menuOpen ? <FiX /> : <FiMenu />}</button>
  </header>;
}
