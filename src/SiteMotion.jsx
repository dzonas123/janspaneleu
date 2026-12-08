import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const revealSelector = [
  ".why h2", ".reason-card", ".projects-head", ".homepage-project-grid .project-card",
  ".showcase-section > p", ".showcase-section > h2", ".showcase-card",
  ".services-hub-heading", ".service-feature", ".site-footer",
  ".all-projects-grid .project-card",
  ".development-work h2", ".development-card", ".courses-content > h2", ".course-card",
  ".graphic-services h2", ".graphic-service", ".graphic-process h2",
  ".case-overview", ".case-gallery img",
].join(", ");

export function SiteMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const home = document.querySelector(".home-v2");
    root.classList.toggle("is-home", Boolean(home));

    let observer;
    let items = [];
    if (!home) {
      items = [...document.querySelectorAll(revealSelector)];
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.add("is-visible");
          observer.unobserve(target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
      items.forEach((item, index) => {
        item.classList.add("motion-reveal");
        item.style.setProperty("--reveal-delay", `${(index % 3) * 85}ms`);
        if (item.getBoundingClientRect().top < window.innerHeight * 0.9) item.classList.add("is-visible");
        else observer.observe(item);
      });
      root.classList.add("motion-ready");
    }

    const homeMotion = gsap.matchMedia();
    if (home) {
      homeMotion.add("(prefers-reduced-motion: no-preference)", () => {
        const cleanups = [];
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .fromTo(".home-title-word", { autoAlpha: 0, yPercent: 90, rotate: 4 }, { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.1 }, 0)
          .fromTo(".home-intro-lead", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.3)
          .fromTo(".studio-screen, .studio-portrait", { autoAlpha: 0, y: 65, scale: 0.88 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.25, stagger: 0.12 }, 0.33)
          .fromTo(".home-partner-strip", { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, duration: 0.85 }, 1.0);

        const ticker = home.querySelector(".home-ticker-track");
        if (ticker) {
          const loop = gsap.to(ticker, { xPercent: -50, duration: 28, repeat: -1, ease: "none" });
          const slowTicker = () => gsap.to(loop, { timeScale: 0.3, duration: 0.5, overwrite: true });
          const resumeTicker = () => gsap.to(loop, { timeScale: 1, duration: 0.5, overwrite: true });
          ticker.parentElement.addEventListener("pointerenter", slowTicker);
          ticker.parentElement.addEventListener("pointerleave", resumeTicker);
          cleanups.push(() => {
            ticker.parentElement.removeEventListener("pointerenter", slowTicker);
            ticker.parentElement.removeEventListener("pointerleave", resumeTicker);
          });
        }

        const enter = (element, from = {}) => gsap.fromTo(element,
          { autoAlpha: 0, y: 48, ...from },
          { autoAlpha: 1, y: 0, scale: 1, duration: 1.05, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 86%", once: true } },
        );
        gsap.utils.toArray(".home-project", home).forEach((card) => {
          enter(card, { y: 70, scale: 0.965 });
          const visual = card.querySelector(".home-project-visual");
          const copy = card.querySelectorAll(".home-project-copy > *");
          if (visual) gsap.fromTo(visual, { clipPath: "inset(0 100% 0 0)" }, {
            clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power4.inOut",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          });
          if (copy.length) gsap.fromTo(copy, { autoAlpha: 0, x: 34 }, {
            autoAlpha: 1, x: 0, duration: 0.85, stagger: 0.09, delay: 0.22, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          });
          const moveSpot = (event) => {
            const bounds = card.getBoundingClientRect();
            card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
            card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
          };
          card.addEventListener("pointermove", moveSpot, { passive: true });
          cleanups.push(() => {
            card.removeEventListener("pointermove", moveSpot);
            card.style.removeProperty("--spot-x");
            card.style.removeProperty("--spot-y");
          });
        });
        [".home-section-head", ".home-about-top", ".home-services-head", ".home-gallery-heading"]
          .forEach((selector) => {
            const element = home.querySelector(selector);
            if (element) enter(element);
          });
        gsap.utils.toArray(".home-about-top h2, .home-services-head h2, .home-gallery-heading h2", home).forEach((heading) => {
          gsap.fromTo(heading, { clipPath: "inset(0 0 100% 0)", y: 30 }, {
            clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.15, ease: "power3.inOut",
            scrollTrigger: { trigger: heading, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray(".home-reason-card, .home-service", home).forEach((element) => enter(element, { y: 32 }));
        gsap.utils.toArray(".home-service", home).forEach((row) => {
          gsap.fromTo(row, { "--line-scale": 0 }, {
            "--line-scale": 1, duration: 1.1, ease: "power3.inOut",
            scrollTrigger: { trigger: row, start: "top 88%", once: true },
          });
        });
        const galleryCards = home.querySelectorAll(".home-gallery-card");
        if (galleryCards.length) gsap.fromTo(galleryCards[0], { autoAlpha: 0, y: 45, scale: 0.96 }, {
          autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".home-gallery-track", start: "top 85%", once: true },
        });
        gsap.fromTo(".home-contact-word", { autoAlpha: 0, yPercent: 70, rotate: 3 }, {
          autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: ".home-contact", start: "top 78%", once: true },
        });
        gsap.fromTo(".home-contact-cta", { autoAlpha: 0, y: 35 }, {
          autoAlpha: 1, y: 0, duration: 1, delay: 0.25, ease: "power3.out",
          scrollTrigger: { trigger: ".home-contact", start: "top 78%", once: true },
        });

        const navButtons = [...home.querySelectorAll(".main-nav button")];
        ["projects", "why", "contact"].forEach((id, index) => {
          const section = home.querySelector(`#${id}`);
          if (!section) return;
          const setActive = () => navButtons.forEach((button, buttonIndex) => {
            button.classList.toggle("is-current", buttonIndex === index);
            if (buttonIndex === index) button.setAttribute("aria-current", "location");
            else button.removeAttribute("aria-current");
          });
          ScrollTrigger.create({ trigger: section, start: "top 40%", end: "bottom 40%", onEnter: setActive, onEnterBack: setActive });
        });
        cleanups.push(() => navButtons.forEach((button) => {
          button.classList.remove("is-current");
          button.removeAttribute("aria-current");
        }));
        return () => cleanups.forEach((cleanup) => cleanup());
      }, home);
    }

    const desktopMotion = gsap.matchMedia();
    if (home) {
      desktopMotion.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
        const cleanups = [];
        gsap.to(".home-studio", { y: 84, scale: 0.94, autoAlpha: 0.42, ease: "none", scrollTrigger: { trigger: ".home-intro", start: "top top", end: "bottom top", scrub: 1 } });
        gsap.to(".home-intro-copy", { y: -35, autoAlpha: 0.28, ease: "none", scrollTrigger: { trigger: ".home-intro", start: "top top", end: "65% top", scrub: 1 } });
        gsap.utils.toArray(".home-project", home).forEach((card) => {
          const image = card.querySelector(".home-project-visual img");
          if (image) gsap.fromTo(image, { y: -18 }, { y: 18, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
        });
        gsap.utils.toArray(".home-reason-card", home).forEach((card) => {
          gsap.set(card, { transformPerspective: 900 });
          const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.55, ease: "power3.out" });
          const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.55, ease: "power3.out" });
          const move = (event) => {
            const rect = card.getBoundingClientRect();
            rotateX((0.5 - (event.clientY - rect.top) / rect.height) * 5);
            rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 5);
          };
          const reset = () => { rotateX(0); rotateY(0); };
          card.addEventListener("pointermove", move, { passive: true });
          card.addEventListener("pointerleave", reset);
          cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", reset); });
        });

      const studio = home.querySelector(".home-studio");
      const layers = [[".studio-screen-left", -12], [".studio-screen-center", 9], [".studio-screen-right", 12], [".studio-portrait", -17]]
        .map(([selector, distance]) => [studio?.querySelector(selector), distance]);
      const movers = layers.map(([layer, distance]) => layer && {
        distance,
        x: gsap.quickTo(layer, "x", { duration: 0.55, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 0.55, ease: "power3.out" }),
      });
      const moveStudio = (event) => {
        const bounds = studio.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
        movers.forEach((move) => { if (move) { move.x(x * move.distance); move.y(y * Math.abs(move.distance) * 0.6); } });
      };
      const resetStudio = () => movers.forEach((move) => { if (move) { move.x(0); move.y(0); } });
      studio?.addEventListener("pointermove", moveStudio, { passive: true });
      studio?.addEventListener("pointerleave", resetStudio);
      cleanups.push(() => {
        studio?.removeEventListener("pointermove", moveStudio);
        studio?.removeEventListener("pointerleave", resetStudio);
      });

      home.querySelectorAll(".home-contact-main button").forEach((button) => {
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
        cleanups.push(() => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", reset); });
      });
        return () => cleanups.forEach((cleanup) => cleanup());
      }, home);
    }

    const subpage = document.querySelector(".projects-page, .case-study, .development-page, .courses-page, .graphic-page, .products-page, .cv-page");
    const subpageMotion = gsap.matchMedia();
    if (subpage) {
      subpageMotion.add("(prefers-reduced-motion: no-preference)", () => {
        const cardCleanups = [];
        const hero = subpage.querySelector(".development-hero, .courses-hero, .graphic-hero, .products-hero, .all-projects, .case-hero, .cv-toolbar");
        const title = hero?.querySelector("h1");
        const lead = hero?.querySelector(".development-lead, .courses-lead, .graphic-hero-copy > p, .products-hero > p, .case-title > p");
        const frames = hero?.querySelectorAll(".editorial-frame");
        if (title) gsap.fromTo(title, { autoAlpha: 0, y: 58, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.15, ease: "power3.out" });
        if (lead) gsap.fromTo(lead, { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, duration: .9, delay: .22, ease: "power3.out" });
        if (frames?.length) gsap.fromTo(frames, { autoAlpha: 0, y: 65, scale: .91 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: .13, delay: .2, ease: "power3.out" });
        subpage.querySelectorAll(".home-project").forEach((card) => {
          const visual = card.querySelector(".home-project-visual");
          const copy = card.querySelectorAll(".home-project-copy > *");
          gsap.fromTo(card, { autoAlpha: 0, y: 70, scale: .965 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.05, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 86%", once: true } });
          if (visual) gsap.fromTo(visual, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: card, start: "top 84%", once: true } });
          if (copy.length) gsap.fromTo(copy, { autoAlpha: 0, x: 34 }, { autoAlpha: 1, x: 0, duration: .85, stagger: .09, delay: .22, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 84%", once: true } });
          const moveSpot = (event) => {
            const bounds = card.getBoundingClientRect();
            card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
            card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
          };
          card.addEventListener("pointermove", moveSpot, { passive: true });
          cardCleanups.push(() => { card.removeEventListener("pointermove", moveSpot); card.style.removeProperty("--spot-x"); card.style.removeProperty("--spot-y"); });
        });
        gsap.utils.toArray(".product-visual, .showcase-preview", subpage).forEach((visual) => {
          gsap.fromTo(visual, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.25, ease: "power3.inOut", scrollTrigger: { trigger: visual, start: "top 84%", once: true } });
        });
        gsap.utils.toArray(".graphic-steps article, .product-feature, .development-process, .products-cta", subpage).forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 38 }, { autoAlpha: 1, y: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
        });
        return () => cardCleanups.forEach((cleanup) => cleanup());
      }, subpage);
      subpageMotion.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".editorial-frame img", subpage).forEach((visual, index) => {
          gsap.fromTo(visual, { yPercent: index ? -5 : 5, scale: 1.08 }, { yPercent: index ? 5 : -5, scale: 1.08, ease: "none", scrollTrigger: { trigger: visual.closest(".editorial-art"), start: "top bottom", end: "bottom top", scrub: 1 } });
        });
        gsap.utils.toArray(".home-project", subpage).forEach((card) => {
          const image = card.querySelector(".home-project-visual img");
          if (image) gsap.fromTo(image, { y: -18 }, { y: 18, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
        });
      }, subpage);
    }

    const fallbackHero = home ? null : document.querySelector(".hero-image");
    const fallbackParallax = () => {
      if (fallbackHero && window.innerWidth > 960) fallbackHero.style.setProperty("--hero-parallax", `${Math.min(window.scrollY * 0.08, 35)}px`);
    };
    fallbackHero?.classList.add("motion-parallax");
    window.addEventListener("scroll", fallbackParallax, { passive: true });
    fallbackParallax();

    const cursor = document.querySelector(".motion-cursor");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let cursorFrame = 0;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;
    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      cursorFrame = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.4 ? window.requestAnimationFrame(animateCursor) : 0;
    };
    const onPointerMove = (event) => {
      if (!finePointer.matches || event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      const project = event.target.closest(".project-card, .showcase-card, .home-project, .home-gallery-card, .home-service");
      cursor.classList.add("is-active");
      cursor.classList.toggle("is-project", Boolean(project));
      cursor.classList.toggle("is-action", !project && Boolean(event.target.closest(".site-header a, .site-header button, .home-v2 a, .home-v2 button")));
      cursor.classList.toggle("on-light", Boolean(event.target.closest(".home-v2")));
      if (!cursorFrame) cursorFrame = window.requestAnimationFrame(animateCursor);
    };
    const hideCursor = () => cursor.classList.remove("is-active", "is-project", "is-action", "on-light");
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      observer?.disconnect();
      items.forEach((item) => { item.classList.remove("motion-reveal", "is-visible"); item.style.removeProperty("--reveal-delay"); });
      homeMotion.revert();
      desktopMotion.revert();
      subpageMotion.revert();
      root.classList.remove("motion-ready", "is-home");
      fallbackHero?.classList.remove("motion-parallax");
      fallbackHero?.style.removeProperty("--hero-parallax");
      window.removeEventListener("scroll", fallbackParallax);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      window.cancelAnimationFrame(cursorFrame);
    };
  }, []);

  return <div className="motion-cursor" aria-hidden="true"><span>↗</span></div>;
}
