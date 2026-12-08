import { SiteHeader } from "./SiteHeader.jsx";
import { FiDownload, FiPrinter } from "react-icons/fi";
import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const locales = {
  cs: { flag: "flag-cz.svg", label: "Čeština", nav: ["UI/UX Design", "Grafický Design", "Vývoj Softwaru", "Kurzy a Školení", "Produkty"], contact: "Kontaktovat", cv: "CV", title: "Životopis", greeting: "Profil", print: "Tisk / textové PDF" },
  en: { flag: "flag-gb.svg", label: "English", nav: ["UI/UX Design", "Graphic Design", "Software Development", "Courses & Training", "Products"], contact: "Contact", cv: "CV", title: "Curriculum vitae", greeting: "Profile", print: "Print / text PDF" },
  de: { flag: "flag-de.svg", label: "Deutsch", nav: ["UI/UX Design", "Grafikdesign", "Softwareentwicklung", "Kurse & Schulungen", "Produkte"], contact: "Kontakt", cv: "CV", title: "Lebenslauf", greeting: "Profil", print: "Druck / Text-PDF" },
};

const content = {
  cs: {
    intro: ["Jsem UI/UX a product designer z Brna. Navrhuji webové, mobilní i desktopové produkty od uživatelského výzkumu a definice problému přes informační architekturu, user flows a wireframy až po prototypy, testování použitelnosti a finální UI.", "Ve Figmě stavím komponenty a design systémy, připravuji předání vývoji a hlídám konzistenci i přístupnost. Znalost HTML, CSS, databází a Storybooku mi pomáhá navrhovat realizovatelná řešení.", "Vibe coding a AI automatizace používám k rychlému ověřování nápadů a tvorbě funkčních prototypů. Propojuji produktové cíle, potřeby uživatelů a technické možnosti týmu."],
    experience: "Pracovní zkušenosti", education: "Vzdělání", skills: "Dovednosti", current: "leden 2025 – současnost",
    roles: [
      ["VisualBoost", "Senior Designer & Team Lead", "Vedu kreativní tým a návrh digitálních produktů pro klienty. Koordinuji UX strukturu, prototypy, finální UI a předání návrhů vývoji."],
      ["ForClassMates", "Senior Lead UI/UX Designer · 2023–2025", "Vedl jsem redesign webové a mobilní ed-tech platformy: navigaci, uživatelské toky, UI a spolupráci s vývojem. Po redesignu platforma vyrostla z 6 000 na 20 000+ aktivních uživatelů."],
      ["Forecom Solutions", "Senior Designer & Team Lead · 2020–2023", "Pro klientské produkty jsem řešil uživatelský výzkum, analýzu konkurence, user flows a wireframy. Pro Forecom jsem navrhl responzivní web, rebranding a design systém s komponentami."],
      ["Honeywell", "Mid-Level UI/UX Designer · 2019–2020", "Redesign desktopové aplikace Horus pro letectví. Sjednocení dříve oddělených funkcí do přehledného rozhraní, komponenty a design systém ve spolupráci s vývojáři."],
    ],
    school: "Střední umělecká škola v Brně · Graphics & Motion Design", schoolCopy: "Vizuální komunikace, grafický a motion design, web a práce s digitálním obsahem.", portfolio: "Portfolio", download: "Stáhnout PDF", downloading: "Připravuji PDF…", footer: "UI/UX design a vývoj, který posouvá projekty dál.", lead: "Máte projekt na mysli?",
  },
  en: {
    intro: ["I am a UI/UX and product designer based in Brno. I design web, mobile and desktop products from user research and problem definition through information architecture, user flows and wireframes to prototypes, usability testing and final UI.", "I build components and design systems in Figma, prepare developer handoff and focus on consistency and accessibility. Knowledge of HTML, CSS, databases and Storybook helps me design solutions that can be built.", "I use vibe coding and AI automation to validate ideas quickly and build functional prototypes. I connect product goals, user needs and technical constraints."],
    experience: "Work experience", education: "Education", skills: "Skills", current: "January 2025 – present",
    roles: [
      ["VisualBoost", "Senior Designer & Team Lead", "Lead a creative team and design digital products for clients. Coordinate UX structure, prototypes, final UI and developer handoff."],
      ["ForClassMates", "Senior Lead UI/UX Designer · 2023–2025", "Led the redesign of a web and mobile ed-tech platform, covering navigation, user flows, UI and collaboration with developers. Active users grew from 6,000 to 20,000+ after the redesign."],
      ["Forecom Solutions", "Senior Designer & Team Lead · 2020–2023", "Worked on user research, competitive analysis, user flows and wireframes for client products. Designed Forecom's responsive website, rebrand and component-based design system."],
      ["Honeywell", "Mid-Level UI/UX Designer · 2019–2020", "Redesigned the Horus aviation desktop app, bringing separate functions into one clear interface with reusable components and a design system in collaboration with developers."],
    ],
    school: "Secondary School of Arts, Brno · Graphics & Motion Design", schoolCopy: "Visual communication, graphic and motion design, websites and digital content.", portfolio: "Portfolio", download: "Download PDF", downloading: "Preparing PDF…", footer: "UI/UX design and development that moves projects forward.", lead: "Have a project in mind?",
  },
  de: {
    intro: ["Ich bin UI/UX- und Product Designer aus Brünn. Ich gestalte Web-, Mobile- und Desktop-Produkte von Nutzerforschung und Problemdefinition über Informationsarchitektur, User Flows und Wireframes bis zu Prototypen, Usability-Tests und finalem UI.", "Mit Figma entwickle ich Komponenten und Designsysteme, bereite die Übergabe an die Entwicklung vor und achte auf Konsistenz und Barrierefreiheit. Kenntnisse in HTML, CSS, Datenbanken und Storybook helfen mir, umsetzbare Lösungen zu entwerfen.", "Vibe Coding und KI-Automatisierung nutze ich, um Ideen schnell zu prüfen und funktionsfähige Prototypen zu erstellen. Ich verbinde Produktziele, Nutzerbedürfnisse und technische Anforderungen."],
    experience: "Berufserfahrung", education: "Ausbildung", skills: "Kompetenzen", current: "Januar 2025 – heute",
    roles: [
      ["VisualBoost", "Senior Designer & Team Lead", "Leitung eines Kreativteams und digitaler Produktprojekte. UX-Struktur, Prototypen, UI und Übergabe an die Entwicklung."],
      ["ForClassMates", "Senior Lead UI/UX Designer · 2023–2025", "Redesign einer EdTech-Plattform für Web und Mobile: Navigation, User Flows und UI. Aktive Nutzer stiegen danach von 6.000 auf über 20.000."],
      ["Forecom Solutions", "Senior Designer & Team Lead · 2020–2023", "Nutzerforschung, Wettbewerbsanalyse, User Flows und Wireframes. Für Forecom: responsiver Webauftritt, Rebranding und komponentenbasiertes Designsystem."],
      ["Honeywell", "Mid-Level UI/UX Designer · 2019–2020", "Horus-Desktop-App für die Luftfahrt neugestaltet: getrennte Funktionen vereint, Komponenten und Designsystem mit der Entwicklung abgestimmt."],
    ],
    school: "Kunstschule Brünn · Grafik & Motion Design", schoolCopy: "Visuelle Kommunikation, Grafik- und Motion Design, Websites und digitale Inhalte.", portfolio: "Portfolio", download: "PDF herunterladen", downloading: "PDF wird vorbereitet…", footer: "UI/UX-Design und Entwicklung, die Projekte voranbringen.", lead: "Haben Sie ein Projekt im Kopf?",
  },
};

const skills = ["Figma", "Product Design", "UI/UX Design", "User Research", "Usability Testing", "Information Architecture", "User Flows", "Wireframing", "Prototyping", "Design Systems", "Storybook", "Accessibility", "HTML & CSS", "Databases", "AI Automation", "Vibe Coding", "Responsive Design", "Webflow", "Framer"];

export function CV() {
  const [locale, setLocale] = useState(() => localStorage.getItem("spanel-locale") || "cs");
  const [isDownloading, setIsDownloading] = useState(false);
  const cvRef = useRef(null);
  const t = locales[locale];
  const copy = content[locale];
  const chooseLocale = (code) => { setLocale(code); localStorage.setItem("spanel-locale", code); document.documentElement.lang = code; };
  const downloadPdf = async () => {
    if (!cvRef.current || isDownloading) return;
    setIsDownloading(true);
    try {
      await document.fonts?.ready;
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      const canvas = await html2canvas(cvRef.current.querySelector(".cv-paper"), {
        backgroundColor: "#1c1c1e",
        scale: 2,
        windowWidth: 1100,
        useCORS: true,
        logging: false,
        onclone: (documentClone) => documentClone.body.classList.add("cv-export-capture"),
      });
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.94), "JPEG", 0, 0, 210, 297, undefined, "FAST");
      // Keep the visual export intact while giving PDF readers the same content as text.
      const searchableText = [
        "Jan Španěl", "Senior UI/UX Designer", "Product Designer", "Brno",
        "janspanelwork@gmail.com", "+420 705 943 493", "janspanel.eu",
        t.greeting, ...copy.intro, copy.experience,
        ...copy.roles.flatMap(([company, role, description]) => [company, role, description]),
        copy.education, copy.school, copy.schoolCopy, copy.skills, ...skills,
      ].join("\n").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
      pdf.setProperties({ title: `Jan Spanel - ${t.title}`, subject: "UI/UX and Product Design CV", author: "Jan Španěl", keywords: skills.join(", ") });
      pdf.setFont("helvetica").setFontSize(8);
      pdf.text(pdf.splitTextToSize(searchableText, 186), 12, 12, { renderingMode: "invisible", lineHeightFactor: 1.15 });
      pdf.save(`Jan-Spanel-CV-${locale.toUpperCase()}.pdf`);
    } finally {
      setIsDownloading(false);
    }
  };
  return <main className="cv-page">
    <SiteHeader locale={locale} onLocaleChange={chooseLocale} />
    <div className="cv-toolbar"><h1>{t.title}</h1><div className="cv-actions"><button className="cv-print" onClick={() => window.print()}><FiPrinter aria-hidden="true" />{t.print}</button><button className="cv-download" onClick={downloadPdf} disabled={isDownloading}><FiDownload aria-hidden="true" />{isDownloading ? copy.downloading : copy.download}</button></div></div>
    <div className="cv-document" ref={cvRef}>
      <article className="cv-paper">
        <header className="cv-paper-top"><span className="cv-wordmark">SPANEL</span><span>{t.title}</span></header>
        <div className="cv-cover"><div><h2>Jan Španěl</h2><p>Senior UI/UX Designer<br />Product Designer</p></div><div className="cv-portrait" role="img" aria-label="Jan Španěl" /></div>
        <div className="cv-contact-line"><a href="mailto:janspanelwork@gmail.com">janspanelwork@gmail.com</a><a href="tel:+420705943493">+420 705 943 493</a><a href="https://janspanel.eu" target="_blank" rel="noreferrer">janspanel.eu</a></div>
        <div className="cv-content-grid">
          <div className="cv-about-column"><div className="cv-intro-copy"><h3 className="cv-greeting">{t.greeting}</h3>{copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><section className="cv-detail-section cv-skills"><h3>{copy.skills}</h3><div className="cv-skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section></div>
          <div className="cv-career-column"><section className="cv-detail-section"><h3>{copy.experience}</h3><div className="cv-experience">{copy.roles.map(([company, role, description]) => <article key={company}><h4>{company}</h4><p className="cv-role">{role}{company.startsWith("Visual") && <> · {copy.current}</>}</p><p>{description}</p></article>)}</div></section><section className="cv-detail-section cv-education"><h3>{copy.education}</h3><div><h4>{copy.school}</h4><p>{copy.schoolCopy}</p></div></section></div>
        </div>
        <div className="cv-paper-foot"><span>Jan Španěl</span><a href="https://janspanel.eu" target="_blank" rel="noreferrer">janspanel.eu</a></div>
      </article>
    </div>
    <footer className="site-footer"><div><span className="footer-brand">SPANEL</span><p>{copy.footer}</p></div><div className="footer-contact"><p>{copy.lead}</p><a href="mailto:janspanelwork@gmail.com">janspanelwork@gmail.com</a><a className="footer-phone" href="tel:+420705943493">+420 705 943 493</a></div><a className="footer-cv" href="/cv">{t.cv}</a><p className="footer-copy">© 2026 SPANEL</p></footer>
  </main>;
}
