import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function HomeEntry() {
  const screenRef = useRef(null);

  useLayoutEffect(() => {
    const screen = screenRef.current;
    const home = screen.closest(".home-v2");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navigation = performance.getEntriesByType("navigation")[0];
    const deepLink = window.location.hash && window.location.hash !== "#top";
    if (reduceMotion.matches || deepLink || window.scrollY > 1 || navigation?.type === "back_forward") return;

    const title = home.querySelector("#home-title");
    const portrait = home.querySelector(".home-intro-portrait");
    const lead = home.querySelector(".home-intro-lead");
    const projects = home.querySelectorAll(".home-hero-project");
    const ticker = home.querySelector(".home-partner-strip");
    const meter = screen.querySelector(".home-entry-meter");
    const fill = meter.querySelector(".home-entry-fill");
    const count = meter.querySelector(".home-entry-count");
    const titleRect = title.getBoundingClientRect();
    const portraitRect = portrait.getBoundingClientRect();
    if (!titleRect.width || !portraitRect.width) return;

    const centerX = document.documentElement.clientWidth / 2;
    const photoSize = Math.min(gsap.utils.clamp(112, 160, centerX * 0.46), window.innerHeight * 0.25);
    const titleWidth = Math.min(430, centerX * 1.65, titleRect.width * window.innerHeight * 0.17 / titleRect.height);
    const titleScale = titleWidth / titleRect.width;
    const titleHeight = titleRect.height * titleScale;
    const openingTop = (window.innerHeight - photoSize - titleHeight - 49) / 2;
    const titleTop = openingTop + photoSize + 21;
    let active = true;
    let imageDeadline;
    let timeline;
    let imagesReady = false;
    let waitingForImages = false;
    const progress = { value: 1 };
    const setFill = gsap.quickSetter(fill, "scaleX");

    function renderProgress() {
      setFill(progress.value / 100);
      const label = String(Math.floor(progress.value));
      if (count.textContent !== label) count.textContent = label;
    }

    function finish() {
      if (!active) return;
      active = false;
      clearTimeout(imageDeadline);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", finish);
      window.removeEventListener("keydown", onKey);
      reduceMotion.removeEventListener("change", finish);
      scope.revert();
      screen.hidden = true;
      home.classList.remove("is-entering");
    }

    function onScroll() {
      if (window.scrollY > 1) finish();
    }

    function onKey(event) {
      if (event.key === "Escape" || event.key === "Tab") finish();
    }

    const scope = gsap.context(() => {
      gsap.set(title, {
        x: centerX - titleWidth / 2 - titleRect.left,
        y: titleTop - titleRect.top,
        scale: titleScale,
        transformOrigin: "0 0",
      });
      gsap.set(portrait, {
        x: centerX - photoSize / 2 - portraitRect.left,
        y: openingTop - portraitRect.top,
        scale: photoSize / portraitRect.width,
        transformOrigin: "0 0",
        borderRadius: "13%",
      });
      gsap.set(lead, { opacity: 0, y: 12 });
      gsap.set(projects, { opacity: 0, y: 18, clipPath: "inset(0 0 12% round 14px)" });
      gsap.set(ticker, { opacity: 0 });
      gsap.set(meter, { top: titleTop + titleHeight + 22 });
      gsap.set(fill, { scaleX: 0.01 });
      renderProgress();

      timeline = gsap.timeline({ paused: true, onComplete: finish, defaults: { ease: "power2.inOut" } })
        .to(progress, { value: 100, duration: 0.68, ease: "sine.inOut", onUpdate: renderProgress }, 0)
        .addPause(0.55, () => {
          if (imagesReady) timeline.play();
          else waitingForImages = true;
        })
        .addLabel("handoff", 0.81)
        .to(meter, { opacity: 0, y: -4, duration: 0.25, ease: "sine.inOut" }, "handoff")
        .to(portrait, { x: 0, y: 0, scale: 1, borderRadius: "50%", duration: 1.04 }, "handoff")
        .to(title, { x: 0, y: 0, scale: 1, duration: 1.08 }, "handoff+=0.1")
        .to(screen, { clipPath: "inset(0 0 100% 0)", opacity: 0, duration: 1.07, ease: "sine.inOut" }, "handoff+=0.09")
        .to(lead, { opacity: 1, y: 0, duration: 0.49, ease: "sine.out" }, "handoff+=0.67")
        .to(projects, { opacity: 1, y: 0, clipPath: "inset(0 0 0% round 14px)", duration: 0.57, stagger: 0.055, ease: "sine.out" }, "handoff+=0.61")
        .to(ticker, { opacity: 1, duration: 0.4, ease: "sine.out" }, "handoff+=0.82");
    }, home);

    home.classList.add("is-entering");
    screen.hidden = false;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", finish);
    window.addEventListener("keydown", onKey);
    reduceMotion.addEventListener("change", finish);

    // Wait for the opening imagery with a deadline so slow images never hold up the page.
    const deadline = new Promise((resolve) => { imageDeadline = setTimeout(resolve, 760); });
    const firstPreview = projects[0]?.querySelector("img");
    const ready = Promise.allSettled([portrait.decode(), firstPreview?.decode()]);
    Promise.race([ready, deadline]).then(() => {
      if (!active) return;
      clearTimeout(imageDeadline);
      imagesReady = true;
      if (waitingForImages) timeline.play();
    });
    timeline.play();

    return finish;
  }, []);

  return (
    <div ref={screenRef} className="home-entry-screen" aria-hidden="true" hidden>
      <div className="home-entry-meter">
        <div className="home-entry-track"><span className="home-entry-fill" /></div>
        <div className="home-entry-readout"><span className="home-entry-count">1</span><span className="home-entry-unit">%</span></div>
      </div>
    </div>
  );
}
