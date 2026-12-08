import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { gsap } from "gsap";

const labels = {
  cs: ["Práce", "O mně", "Kontakt"],
  en: ["Work", "About", "Contact"],
  de: ["Arbeiten", "Über mich", "Kontakt"],
};
const dockLabels = {
  cs: ["Zobrazit navigaci", "Zpět nahoru"],
  en: ["Show navigation", "Back to top"],
  de: ["Navigation anzeigen", "Nach oben"],
};
const languages = {
  cs: { label: "Čeština", flag: "flag-cz.svg" },
  en: { label: "English", flag: "flag-gb.svg" },
  de: { label: "Deutsch", flag: "flag-de.svg" },
};

export function SiteHeader({ locale = "cs", onLocaleChange, home = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [compact, setCompact] = useState(() => window.scrollY > 64);
  const [dockHovered, setDockHovered] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);
  const [dockFocused, setDockFocused] = useState(false);
  const navRef = useRef(null);
  const dockToggleRef = useRef(null);
  const dockFocusTarget = useRef(null);
  const progressRef = useRef(null);
  const dockExpanded = !compact || dockHovered || dockOpen || dockFocused;

  useLayoutEffect(() => {
    if (dockExpanded && dockFocusTarget.current === "links") {
      dockFocusTarget.current = null;
      navRef.current?.querySelector(".portfolio-nav-links button")?.focus({ preventScroll: true });
    } else if (!dockExpanded && dockFocusTarget.current === "toggle") {
      dockFocusTarget.current = null;
      dockToggleRef.current?.focus({ preventScroll: true });
    }
  }, [dockExpanded]);

  useEffect(() => {
    const scrollRoot = document.scrollingElement || document.documentElement;
    const progress = progressRef.current;
    let condensed = window.scrollY > 64;
    const update = () => {
      const scrollRange = scrollRoot.scrollHeight - scrollRoot.clientHeight;
      const fraction = scrollRange > 0 ? Math.min(1, Math.max(0, scrollRoot.scrollTop / scrollRange)) : 0;
      progress?.style.setProperty("--scroll-progress", fraction);

      const next = window.scrollY > (condensed ? 24 : 64);
      if (next === condensed) return;
      condensed = next;
      setCompact(next);
    };
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 961px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = Array.from(navRef.current?.querySelectorAll(".portfolio-nav-links button") || [], (button) => {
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
    setDockOpen(false);
    setLocaleOpen(false);
    if (!home) {
      window.location.assign(`/#${target}`);
      return;
    }
    document.getElementById(target)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const language = languages[locale] || languages.cs;
  const [showNavLabel, topLabel] = dockLabels[locale] || dockLabels.cs;
  return <header className={`site-header portfolio-header${compact ? " is-compact" : ""}`}>
    <button className="brand" onClick={() => goTo("top")} aria-label="Přejít na začátek">SPANEL</button>
    <nav ref={navRef} className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Hlavní navigace"
      data-dock-expanded={dockExpanded}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && window.matchMedia("(min-width: 961px)").matches) setDockHovered(true);
      }}
      onPointerLeave={() => setDockHovered(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDockOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !compact || !dockExpanded || !window.matchMedia("(min-width: 961px)").matches) return;
        event.preventDefault();
        dockFocusTarget.current = "toggle";
        setDockOpen(false);
        setDockHovered(false);
        setDockFocused(false);
      }}
    >
      <button ref={dockToggleRef} className="portfolio-dock-control portfolio-dock-toggle" aria-label={showNavLabel}
        aria-controls="portfolio-nav-links" aria-expanded={dockExpanded} tabIndex={dockExpanded ? -1 : undefined}
        onClick={() => {
          dockFocusTarget.current = "links";
          setDockOpen(true);
        }}>
        <FiMenu aria-hidden="true" />
      </button>
      <div className="portfolio-nav-links" id="portfolio-nav-links"
        onFocus={() => setDockFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setDockFocused(false);
        }}
      >
        {["projects", "why", "contact"].map((target, index) => <button key={target} onClick={() => goTo(target)}>{(labels[locale] || labels.cs)[index]}</button>)}
      </div>
      <button ref={progressRef} className="portfolio-dock-control portfolio-dock-progress" onClick={() => goTo("top")} aria-label={topLabel}>
        <svg viewBox="0 0 28 28" aria-hidden="true">
          <circle className="portfolio-progress-track" cx="14" cy="14" r="11" />
          <circle className="portfolio-progress-fill" cx="14" cy="14" r="11" pathLength="1" transform="rotate(-90 14 14)" />
        </svg>
      </button>
    </nav>
    <div className="header-actions"><div className="locale-switcher">
      <button className="locale-current" onClick={() => setLocaleOpen((open) => !open)} aria-expanded={localeOpen} aria-label="Vybrat jazyk"><img src={`/assets/${language.flag}`} alt="" /><span>{locale.toUpperCase()}</span><FiChevronDown aria-hidden="true" /></button>
      {localeOpen && <div className="locale-menu" role="menu">{Object.entries(languages).map(([code, option]) => <button key={code} className={code === locale ? "selected" : ""} onClick={() => { onLocaleChange?.(code); setLocaleOpen(false); }} role="menuitem"><img src={`/assets/${option.flag}`} alt="" />{option.label}</button>)}</div>}
    </div></div>
    <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Zavřít navigaci" : "Otevřít navigaci"} aria-expanded={menuOpen}>{menuOpen ? <FiX /> : <FiMenu />}</button>
  </header>;
}
