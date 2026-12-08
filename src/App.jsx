import { SiteHeader } from "./SiteHeader.jsx";
import { FiArrowLeft, FiArrowRight, FiArrowUp, FiArrowUpRight, FiAward, FiCompass, FiLayers, FiX } from "react-icons/fi";
import { Fragment, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ProjectDetail } from "./ProjectDetail.jsx";
import { CV } from "./CV.jsx";
import { Development } from "./Development.jsx";
import { Courses } from "./Courses.jsx";
import { GraphicDesign } from "./GraphicDesign.jsx";
import { Products } from "./Products.jsx";
import { ContactModalHost, openContactModal } from "./ContactModal.jsx";
import { SiteMotion } from "./SiteMotion.jsx";
import { HomeEntry } from "./HomeEntry.jsx";
import "./project-carousel.css";

const partners = [["asset-04.png", "Forecom"], ["asset-06.png", "Lignufy"], ["asset-07.png", "ForClassmates"], ["partner-hexagon-energy.png", "Hexagon Energy"], ["partner-logo-blank.png", "Partner"], ["partner-realyx.png", "Realyx"], ["partner-honeywell.png", "Honeywell"], ["partner-raynet.png", "Raynet"]];
const locales = {
  cs: { flag: "flag-cz.svg", label: "Čeština", nav: ["UI/UX Design", "Grafický Design", "Vývoj Softwaru", "Kurzy a Školení", "Produkty"], contact: "Kontaktovat", work: "Ukázky prací", allProjects: "Všechny projekty", clients: "100+ spokojených klientů", intro: "Dobrý den, jmenuji se Jan a věnuji se již 9 tým rokem světu designu a softwaru, poslední 2 roky se věnuji i vývoji takže váš web či aplikaci dokáži nejenom špičkově navrhnout ale také přivést k životu.", partners: "Spolupracoval jsem s:", why: "Proč si vybrat mě?", reasons: [["8+ Let zkušeností", "Pracoval jsem s X globálními lídry, se mnou máte jistotu kvalitní práce."], ["100+ Úspěšných projektů", "Za svou celou kariéru jsem pracoval na více než stovce různorodých projektů"], ["Jsem podnikatel jako vy", "Dokáži porozumět vašim obchodním cílům."]], project: "Máte projekt na mysli?", closing: "Pojďme ho společně přivést k životu.", email: "Napsat e-mail" },
  en: { flag: "flag-gb.svg", label: "English", nav: ["UI/UX Design", "Graphic Design", "Software Development", "Courses & Training", "Products"], contact: "Contact", work: "View my work", allProjects: "All projects", clients: "100+ happy clients", intro: "Hello, my name is Jan. I have spent nine years in the world of design and software, and for the last two years I have also focused on development — so I can not only design your website or app, but bring it to life too.", partners: "I have worked with:", why: "Why choose me?", reasons: [["8+ Years of experience", "I have worked with global leaders, so you can rely on high-quality work."], ["100+ Successful projects", "Throughout my career I have worked on more than one hundred diverse projects."], ["I am an entrepreneur too", "I understand your commercial goals."]], project: "Have a project in mind?", closing: "Let's bring it to life together.", email: "Send an email" },
  de: { flag: "flag-de.svg", label: "Deutsch", nav: ["UI/UX Design", "Grafikdesign", "Softwareentwicklung", "Kurse & Schulungen", "Produkte"], contact: "Kontakt", work: "Arbeitsproben", allProjects: "Alle Projekte", clients: "100+ zufriedene Kunden", intro: "Hallo, ich heiße Jan und beschäftige mich seit neun Jahren mit Design und Software. Seit zwei Jahren entwickle ich auch selbst — deshalb kann ich Ihre Website oder App nicht nur gestalten, sondern auch zum Leben erwecken.", partners: "Ich habe zusammengearbeitet mit:", why: "Warum mich wählen?", reasons: [["8+ Jahre Erfahrung", "Ich habe mit globalen Marktführern gearbeitet — für Sie bedeutet das verlässliche Qualität."], ["100+ Erfolgreiche Projekte", "Im Laufe meiner Karriere habe ich an mehr als hundert vielfältigen Projekten gearbeitet."], ["Unternehmer wie Sie", "Ich verstehe Ihre geschäftlichen Ziele."]], project: "Haben Sie ein Projekt im Kopf?", closing: "Lassen Sie es uns gemeinsam umsetzen.", email: "E-Mail schreiben" },
};
const projects = [
  { slug: "forclassmates", image: "project-forclassmates.png", client: "ForClassMates", title: { cs: "Přeměna ed-tech startupu na dominantní značku", en: "Transforming an ed-tech startup into a leading brand", de: "Vom EdTech-Start-up zur führenden Marke" } },
  { slug: "forecom-solutions", image: "project-forecom.png", client: "Forecom Solutions", title: { cs: "Galaktický rebranding, který posouvá hranice inovace", en: "A galactic rebrand that pushes the boundaries of innovation", de: "Ein galaktisches Rebranding, das die Grenzen der Innovation verschiebt" } },
  { slug: "raynet-crm", image: "project-raynet.png", client: "Raynet CRM", title: { cs: "Jak kreativní reklama pomohla oslovit nové zákazníky a podpořila růst", en: "How creative advertising reached new customers and supported growth", de: "Wie kreative Werbung neue Kunden erreichte und Wachstum förderte" } },
  { slug: "honeywell", image: "project-honeywell.png", client: "HoneyWell", title: { cs: "Tvorba desktopové aplikace pro letecké záznamníky", en: "Creating a desktop app for flight recorders", de: "Entwicklung einer Desktop-App für Flugdatenschreiber" } },
  { slug: "lignufy", image: "project-lignufy.png", client: "Lignufy", title: { cs: "Revoluce v obchodování s dřevem – digitální tržiště na míru", en: "Revolutionising timber trading with a bespoke digital marketplace", de: "Revolution im Holzhandel – ein maßgeschneiderter digitaler Marktplatz" } },
  { slug: "billions-club", image: "project-billionsclub.png", client: "BillionsClub/ForTraders", title: { cs: "Od nuly k desítkám tisíc zákazníků – investiční platforma na míru", en: "From zero to tens of thousands of customers — a bespoke investment platform", de: "Von null zu zehntausenden Kunden – eine maßgeschneiderte Investmentplattform" } },
  { slug: "prusa-research", image: "prusa-case-01.png", client: "Prusa Research", title: { cs: "Black Friday landing page a kampaň pro 3D tiskárny", en: "Black Friday landing page and campaign for 3D printers", de: "Black-Friday-Landingpage und Kampagne für 3D-Drucker" } },
];
const projectHeadings = { cs: "Vybrané UI/UX Design Projekty", en: "Selected UI/UX Design Projects", de: "Ausgewählte UI/UX-Designprojekte" };
const showcaseImages = Array.from({ length: 15 }, (_, index) => `showcase-${String(index + 1).padStart(2, "0")}.png`);
const galleryCopy = {
  cs: { eyebrow: "DALŠÍ UKÁZKY", title: "Další ukázky práce", zoom: "Zvětšit ukázku práce", close: "Zavřít náhled", dialog: "Zvětšená ukázka práce" },
  en: { eyebrow: "MORE WORK", title: "More work samples", zoom: "Enlarge work sample", close: "Close preview", dialog: "Enlarged work sample" },
  de: { eyebrow: "WEITERE ARBEITEN", title: "Weitere Arbeitsproben", zoom: "Arbeitsprobe vergrößern", close: "Vorschau schließen", dialog: "Vergrößerte Arbeitsprobe" },
};

const homeCopy = {
  cs: {
    role: "UI/UX DESIGNÉR · GRAFIK · VÝVOJÁŘ", location: "BRNO / ČESKÁ REPUBLIKA",
    headline: "Jan Španěl", lead: "Propojuji produktový design s vývojem. Od prvních wireframů až po funkční weby a aplikace.", navWork: "Práce", navAbout: "O mně", navContact: "Kontakt", projectLabel: "VYBRANÝ PROJEKT",
    explore: "Prohlédnout práci", scroll: "SCROLLUJTE DÁL", workKicker: "01 / VYBRANÉ PROJEKTY", workTitle: "Vybrané projekty.",
    workIntro: "Každý projekt má jiný cíl. Tady je několik způsobů, jak jsme se k němu dostali.", allWork: "Všechny projekty",
    aboutKicker: "02 / O MNĚ", aboutTitle: "Návrh nekončí obrázkem.", aboutText: "Dobrý návrh musí obstát i mimo prezentaci. Proto propojuji vizuální práci, použitelnost a vývoj — od prvního konceptu až po spuštění.",
    years: "let v designu", delivered: "projektů", partners: "Vybrané spolupráce", servicesKicker: "03 / CO DĚLÁM", servicesTitle: "Design. Vývoj. Předání.",
    services: [
      ["UI/UX design", "Weby a aplikace navržené podle lidí, kteří je skutečně používají."],
      ["Grafický design", "Identita, vizuální systém a materiály, které drží pohromadě."],
      ["Vývoj softwaru", "Návrh převedený do rychlého a funkčního webu nebo aplikace."],
      ["Kurzy a školení", "Praktické know-how pro týmy, které chtějí tvořit lépe."],
      ["Produkty", "Vlastní digitální produkty a nástroje, na kterých pracuji."],
    ],
    galleryKicker: "GALERIE", galleryTitle: "Další práce.", galleryHint: "", contactKicker: "KONTAKT", contactTitle: "Máte projekt na mysli?", contactText: "Pojďme ho společně přivést k životu.", contactAction: "Napsat mi", backTop: "Zpět nahoru",
  },
  en: {
    role: "UI/UX DESIGNER · GRAPHIC DESIGNER · DEVELOPER", location: "BRNO / CZECH REPUBLIC",
    headline: "Jan Španěl", lead: "I bring product design and development together, from early wireframes to working websites and apps.", navWork: "Work", navAbout: "About", navContact: "Contact", projectLabel: "SELECTED PROJECT",
    explore: "Explore my work", scroll: "SCROLL TO EXPLORE", workKicker: "01 / SELECTED WORK", workTitle: "Selected projects.",
    workIntro: "Every project has a different goal. Here are a few ways we got there.", allWork: "All projects",
    aboutKicker: "02 / ABOUT ME", aboutTitle: "The design goes beyond a mockup.", aboutText: "A good design has to work beyond the presentation. I connect visuals, usability and development — from the first concept to launch.",
    years: "years in design", delivered: "projects", partners: "Selected collaborations", servicesKicker: "03 / WHAT I DO", servicesTitle: "Design. Development. Delivery.",
    services: [
      ["UI/UX design", "Websites and apps built around the people who actually use them."],
      ["Graphic design", "Identity, visual systems and materials that work together."],
      ["Software development", "A design turned into a fast, functional website or app."],
      ["Courses and training", "Practical know-how for teams that want to make better work."],
      ["Products", "Digital products and tools I am building."],
    ],
    galleryKicker: "GALLERY", galleryTitle: "More work.", galleryHint: "", contactKicker: "CONTACT", contactTitle: "Have a project in mind?", contactText: "Let's bring it to life together.", contactAction: "Get in touch", backTop: "Back to top",
  },
  de: {
    role: "UI/UX-DESIGNER · GRAFIKDESIGNER · ENTWICKLER", location: "BRÜNN / TSCHECHIEN",
    headline: "Jan Španěl", lead: "Ich verbinde Produktdesign und Entwicklung, vom ersten Wireframe bis zur fertigen Website oder App.", navWork: "Arbeiten", navAbout: "Über mich", navContact: "Kontakt", projectLabel: "AUSGEWÄHLTES PROJEKT",
    explore: "Arbeiten ansehen", scroll: "WEITER SCROLLEN", workKicker: "01 / AUSGEWÄHLTE PROJEKTE", workTitle: "Ausgewählte Projekte.",
    workIntro: "Jedes Projekt hat ein anderes Ziel. Hier sind einige Wege dorthin.", allWork: "Alle Projekte",
    aboutKicker: "02 / ÜBER MICH", aboutTitle: "Design endet nicht beim Entwurf.", aboutText: "Gutes Design muss auch außerhalb einer Präsentation funktionieren. Ich verbinde Gestaltung, Nutzbarkeit und Entwicklung — vom ersten Konzept bis zum Launch.",
    years: "Jahre im Design", delivered: "Projekte", partners: "Ausgewählte Kooperationen", servicesKicker: "03 / LEISTUNGEN", servicesTitle: "Design. Entwicklung. Übergabe.",
    services: [
      ["UI/UX-Design", "Websites und Apps für die Menschen, die sie wirklich nutzen."],
      ["Grafikdesign", "Identität, visuelle Systeme und Materialien aus einem Guss."],
      ["Softwareentwicklung", "Design als schnelle, funktionierende Website oder App."],
      ["Kurse und Schulungen", "Praxiswissen für Teams, die bessere Arbeit machen wollen."],
      ["Produkte", "Eigene digitale Produkte und Werkzeuge, an denen ich arbeite."],
    ],
    galleryKicker: "GALERIE", galleryTitle: "Weitere Arbeiten.", galleryHint: "", contactKicker: "KONTAKT", contactTitle: "Haben Sie ein Projekt im Kopf?", contactText: "Lassen Sie es uns gemeinsam umsetzen.", contactAction: "Kontakt aufnehmen", backTop: "Nach oben",
  },
};
const servicePaths = ["/projects", "/graphic-design", "/development", "/courses", "/products"];

const seoPages = {
  "/": {
    title: "Jan Španěl | UI/UX designer, grafik a vývojář webů a aplikací",
    description: "Jan Španěl je senior UI/UX designer, grafik a software developer z Brna. Navrhuje a vyvíjí weby, aplikace, design systémy, branding i digitální produkty.",
  },
  "/projects": {
    title: "UI/UX design portfolio | Jan Španěl",
    description: "Ukázky UI/UX design projektů Jana Španěla: weby, aplikace, design systémy, rebranding a digitální produkty pro firmy i startupy.",
  },
  "/graphic-design": {
    title: "Grafický design, branding a loga | Jan Španěl",
    description: "Grafický design od Jana Španěla: loga, vizuální identity, branding, tiskoviny, letáky, polepy a marketingové materiály.",
  },
  "/development": {
    title: "Vývoj webů a aplikací | Jan Španěl",
    description: "Návrh a vývoj moderních webů a aplikací. Jan Španěl propojuje UI/UX design, software development a AI workflow pro rychlé dodání digitálních produktů.",
  },
  "/courses": {
    title: "Kurzy UI/UX designu a vibe codingu | Jan Španěl",
    description: "Praktické kurzy UI/UX designu a vibe codingu pro jednotlivce i týmy. Naučte se navrhovat a vytvářet moderní digitální produkty.",
  },
  "/products": {
    title: "Digitální produkty pro fitness a e-commerce | Jan Španěl",
    description: "Rezervační systém pro samoobslužná fitness a sportovní centra a pokročilý e-commerce store s vlastní administrací.",
  },
  "/cv": {
    title: "CV — Jan Španěl | Senior UI/UX Designer",
    description: "Životopis Jana Španěla — seniorního UI/UX designera, grafika a software developera z Brna.",
  },
};

function getPageSeo(pathname) {
  const project = projects.find((item) => pathname === `/projects/${item.slug}`);
  if (project) return {
    title: `${project.client} — UI/UX case study | Jan Španěl`,
    description: `${project.title.cs} — UI/UX design case study od Jana Španěla.`,
  };
  return seoPages[pathname] || seoPages["/"];
}

function setMetaContent(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}

function PageWithContactModal({ children }) {
  return <>{children}<SiteMotion /><ContactModalHost /></>;
}

function ProjectCard({ project, locale }) {
  return <a className="home-project" href={`/projects/${project.slug}`} aria-label={`${project.client}: ${project.title[locale]}`}>
    <div className="home-project-body">
      <div className="home-project-visual"><img src={`/assets/${project.image}`} alt="" loading="lazy" /></div>
      <div className="home-project-copy">
        <h3>{project.client.split("/").map((part, index) => <Fragment key={index}>{index > 0 && <>/<wbr /></>}{part}</Fragment>)}</h3>
        <p>{project.title[locale]}</p>
        <span className="home-project-underline">{homeCopy[locale].explore} <FiArrowUpRight aria-hidden="true" /></span>
      </div>
    </div>
  </a>;
}

function ProjectsIndex() {
  const [locale, setLocale] = useState(() => localStorage.getItem("spanel-locale") || "cs");

  const [selectedShowcase, setSelectedShowcase] = useState(null);
  const selectLocale = (code) => { setLocale(code); localStorage.setItem("spanel-locale", code); document.documentElement.lang = code; };
  return <main className="projects-page">
    <SiteHeader locale={locale} onLocaleChange={selectLocale} />
    <section className="all-projects"><h1>{projectHeadings[locale]}</h1><div className="home-project-list">{projects.map((project) => <ProjectCard project={project} locale={locale} key={project.slug} />)}</div><section className="showcase-section"><h2>{galleryCopy[locale].title}</h2><div className="showcase-grid">{showcaseImages.map((image, index) => <button className="showcase-card" key={image} onClick={() => setSelectedShowcase(image)} aria-label={`${galleryCopy[locale].zoom} ${index + 1}`}><img src={`/assets/${image}`} alt={`${galleryCopy[locale].zoom} ${index + 1}`} /><span>{galleryCopy[locale].zoom}</span></button>)}</div></section></section>
    {selectedShowcase && <div className="showcase-lightbox" role="dialog" aria-modal="true" aria-label="Zvětšená ukázka práce" onClick={() => setSelectedShowcase(null)}><button className="showcase-close" onClick={() => setSelectedShowcase(null)} aria-label="Zavřít náhled"><FiX aria-hidden="true" /></button><div className="showcase-lightbox-inner" onClick={(event) => event.stopPropagation()}><img src={`/assets/${selectedShowcase}`} alt="Zvětšená ukázka práce" /></div></div>}
    <footer className="site-footer" id="contact"><div><span className="footer-brand">SPANEL</span><p>UI/UX design a vývoj, který posouvá projekty dál.</p></div><div className="footer-contact"><p>Máte projekt na mysli?</p><a href="mailto:janspanelwork@gmail.com">janspanelwork@gmail.com</a><a className="footer-phone" href="tel:+420705943493">+420 705 943 493</a></div><a className="footer-cv" href="/cv">CV</a><p className="footer-copy">© 2026 SPANEL</p></footer>
  </main>;
}

export function App() {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  useEffect(() => {
    const metadata = getPageSeo(pathname);
    const canonicalUrl = `https://janspanel.eu${pathname === "/" ? "/" : pathname}`;
    document.title = metadata.title;
    setMetaContent('meta[name="description"]', metadata.description);
    setMetaContent('meta[property="og:title"]', metadata.title);
    setMetaContent('meta[property="og:description"]', metadata.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', metadata.title);
    setMetaContent('meta[name="twitter:description"]', metadata.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
  }, [pathname]);
  if (pathname === "/cv") return <PageWithContactModal><CV /></PageWithContactModal>;
  if (pathname === "/graphic-design") return <PageWithContactModal><GraphicDesign /></PageWithContactModal>;
  if (pathname === "/development") return <PageWithContactModal><Development /></PageWithContactModal>;
  if (pathname === "/courses") return <PageWithContactModal><Courses /></PageWithContactModal>;
  if (pathname === "/products") return <PageWithContactModal><Products /></PageWithContactModal>;
  if (pathname === "/projects") return <PageWithContactModal><ProjectsIndex /></PageWithContactModal>;
  const routeMatch = pathname.match(/^\/projects\/([a-z0-9-]+)/);
  if (routeMatch) return <PageWithContactModal><ProjectDetail slug={routeMatch[1]} /></PageWithContactModal>;

  const [locale, setLocale] = useState(() => localStorage.getItem("spanel-locale") || "cs");
  const [selectedShowcase, setSelectedShowcase] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const galleryIndexRef = useRef(0);
  const t = locales[locale];
  const gallery = galleryCopy[locale];
  const home = homeCopy[locale];
  const goTo = (target) => { document.getElementById(target)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  const chooseLocale = (nextLocale) => { setLocale(nextLocale); localStorage.setItem("spanel-locale", nextLocale); document.documentElement.lang = nextLocale; };
  const scrollGallery = (direction) => {
    const next = Math.max(0, Math.min(showcaseImages.length - 1, galleryIndexRef.current + direction));
    if (next === galleryIndexRef.current) return;
    const track = document.getElementById("home-gallery");
    const cards = track?.querySelectorAll(".home-gallery-card");
    if (!track || !cards?.[next]) return;
    const image = cards[next].querySelector("img");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(track);
    gsap.to(track, { scrollLeft: cards[next].offsetLeft - cards[0].offsetLeft, duration: reduced ? 0 : 1.05, ease: "power3.inOut" });
    if (!reduced) {
      gsap.killTweensOf(image);
      gsap.fromTo(image, { scale: 1.12, filter: "brightness(.72)" }, { scale: 1, filter: "brightness(1)", duration: 1.1, ease: "power2.out" });
    }
    galleryIndexRef.current = next;
    setGalleryIndex(next);
  };
  useEffect(() => {
    const track = document.getElementById("home-gallery");
    if (!track) return;
    const observer = new ResizeObserver(() => {
      const cards = track.querySelectorAll(".home-gallery-card");
      track.scrollLeft = cards[galleryIndexRef.current]?.offsetLeft - cards[0]?.offsetLeft || 0;
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);
  return <PageWithContactModal><main className="home-v2">
    <SiteHeader locale={locale} onLocaleChange={chooseLocale} home />
    <section className="home-intro" id="top" aria-labelledby="home-title">
      <div className="home-intro-copy">
        <div className="home-intro-heading">
          <h1 id="home-title">{home.headline.split(" ").map((word, index) => <span className="home-title-word" key={word}>{word}{index === 0 ? "\u00a0" : ""}</span>)}</h1>
          <img className="home-intro-portrait" src="/assets/jan-spanel-portrait.jpg" alt="" width="84" height="84" fetchPriority="high" />
        </div>
        <p className="home-intro-lead">{home.lead}</p>
      </div>
      <div className="home-hero-work">
        {projects.slice(0, 3).map((project) => (
          <a className="home-hero-project" key={project.slug} href={`/projects/${project.slug}`} aria-label={project.client}>
            <img src={`/assets/${project.image}`} alt="" decoding="async" />
            <span className="home-hero-arrow"><FiArrowUpRight aria-hidden="true" /></span>
          </a>
        ))}
      </div>
      <div className="home-partner-strip" aria-label={t.partners}><div className="home-ticker-window"><div className="home-ticker-track">{[0, 1].map((set) => <div className="home-ticker-set" key={set} aria-hidden={set === 1}>{partners.filter(([, name]) => name !== "Partner").map(([asset, name]) => <img src={`/assets/${asset}`} alt={set === 0 ? name : ""} key={`${name}-${set}`} />)}</div>)}</div></div></div>
    </section>

    <section className="home-work" id="projects" aria-labelledby="home-work-title">
      <div className="home-section-head"><h2 id="home-work-title">{home.workTitle}</h2><p>{home.workIntro}</p></div>
      <div className="home-project-list">{projects.map((project) => <ProjectCard project={project} locale={locale} key={project.slug} />)}</div>
      <a className="home-all-work" href="/projects">{home.allWork}<FiArrowUpRight aria-hidden="true" /></a>
    </section>

    <section className="home-about" id="why" aria-labelledby="home-about-title">
      <div className="home-about-top"><h2 id="home-about-title">{t.why}</h2><p>{t.intro}</p></div>
      <div className="home-reasons">{t.reasons.map(([title, description], index) => { const Icon = [FiAward, FiLayers, FiCompass][index]; return <article className="home-reason-card" key={title}><span className="home-reason-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p></article>; })}</div>
    </section>

    <section className="home-services" aria-labelledby="home-services-title"><div className="home-services-head"><h2 id="home-services-title">{home.servicesTitle}</h2></div><div className="home-service-list">{home.services.map(([name, description], index) => <a href={servicePaths[index]} className="home-service" key={name}><h3>{name}</h3><p>{description}</p><FiArrowUpRight className="home-service-arrow" aria-hidden="true" /></a>)}</div></section>

    <section className="home-gallery" aria-labelledby="home-gallery-title"><div className="home-gallery-heading"><h2 id="home-gallery-title">{home.galleryTitle}</h2><div className="home-gallery-controls"><button onClick={() => scrollGallery(-1)} disabled={galleryIndex === 0} aria-label="Předchozí ukázka"><FiArrowLeft aria-hidden="true" /></button><button onClick={() => scrollGallery(1)} disabled={galleryIndex === showcaseImages.length - 1} aria-label="Další ukázka"><FiArrowRight aria-hidden="true" /></button></div></div><div className="home-gallery-viewport"><div className="home-gallery-track" id="home-gallery">{showcaseImages.map((image, index) => <button className="home-gallery-card" key={image} onClick={() => setSelectedShowcase(image)} aria-label={`${gallery.zoom} ${index + 1}`}><img src={`/assets/${image}`} alt="" loading="lazy" /></button>)}</div></div></section>
    {selectedShowcase && <div className="showcase-lightbox" role="dialog" aria-modal="true" aria-label={gallery.dialog} onClick={() => setSelectedShowcase(null)}><button className="showcase-close" onClick={() => setSelectedShowcase(null)} aria-label={gallery.close}><FiX aria-hidden="true" /></button><div className="showcase-lightbox-inner" onClick={(event) => event.stopPropagation()}><img src={`/assets/${selectedShowcase}`} alt={gallery.dialog} /></div></div>}
    <footer className="home-contact" id="contact"><div className="home-contact-main"><h2>{home.contactTitle.split(" ").map((word, index) => <span className="home-contact-word" key={`${word}-${index}`}>{word}&nbsp;</span>)}</h2><div className="home-contact-cta"><p>{home.contactText}</p><button onClick={openContactModal}>{home.contactAction}<FiArrowUpRight aria-hidden="true" /></button></div></div><div className="home-contact-bottom"><a href="mailto:janspanelwork@gmail.com">janspanelwork@gmail.com</a><a href="tel:+420705943493">+420 705 943 493</a><a href="/cv">CV</a><span>© 2026 SPANEL</span><button onClick={() => goTo("top")}>{home.backTop} <FiArrowUp aria-hidden="true" /></button></div></footer>
    <HomeEntry />
  </main></PageWithContactModal>;
}
