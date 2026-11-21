import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  CodeXml,
  Languages,
  BriefcaseBusiness as LinkedInIcon,
  Mail,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { socials } from "./data/personal";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { type SkillFilter } from "./data/skillFilters";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ContactSection } from "./components/sections/ContactSection";
import "@flaticon/flaticon-uicons/css/regular/rounded.css";
import "./i18n";
import "./App.css";

const ProjectModal = lazy(() =>
  import("./components/projects/ProjectModal").then((module) => ({
    default: module.ProjectModal,
  })),
);

function Site() {
  const { t, i18n } = useTranslation();
  const reduceMotion = useReducedMotion();
  const loc = useLocation();
  const nav = useNavigate();
  const lang = loc.pathname.startsWith("/en") ? "en" : "fr";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState<SkillFilter>("All");
  const [project, setProject] = useState<number | null>(null);
  const [active, setActive] = useState("home");
  const closeProject = useCallback(() => setProject(null), []);
  useEffect(() => {
    if (loc.pathname === "/") nav(`/fr${loc.hash}`, { replace: true });
  }, [loc.hash, loc.pathname, nav]);
  useEffect(() => {
    void i18n.changeLanguage(lang);
  }, [i18n, lang]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((el) => obs.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);
  const changeLang = () => {
    const hash = loc.hash || (active !== "home" ? `#${active}` : "");
    nav(`/${lang === "fr" ? "en" : "fr"}${hash}`);
    setMenu(false);
  };
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t("seo.title");
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", t("seo.description"));
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", t("seo.title"));
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", t("seo.description"));
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", t("seo.title"));
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", t("seo.description"));
    const base = import.meta.env.VITE_SITE_URL;
    const origin = base?.replace(/\/$/, "") || window.location.origin;
    document
      .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
      .forEach((link) => {
        link.href = `${origin}/${link.hreflang}`;
      });
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (base) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.append(canonical);
      }
      canonical.href = `${origin}/${lang}`;
    } else canonical?.remove();
  }, [lang, t]);
  const sectionLinks = [
    "about",
    "skills",
    "projects",
    "experience",
    "services",
    "contact",
  ];
  const jump = () => setMenu(false);
  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-wrap">
          <a
            href={`/${lang}#home`}
            className="brand"
            aria-label="Hamza El Asly home"
          >
            <span className="brand-mark">
              H<span>.</span>
            </span>
            <span>
              Hamza El Asly<small>SOFTWARE ENGINEER</small>
            </span>
          </a>
          <nav
            className={menu ? "nav-links open" : "nav-links"}
            aria-label={t("nav.label")}
          >
            <a onClick={jump} href={`/${lang}#home`}>
              {t("nav.home")}
            </a>
            {sectionLinks.map((id) => (
              <a
                onClick={jump}
                className={active === id ? "active" : ""}
                href={`/${lang}#${id}`}
                key={id}
              >
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="lang-switch"
              onClick={changeLang}
              aria-label={
                lang === "fr" ? "Switch to English" : "Passer en français"
              }
            >
              <Languages size={16} />
              {lang.toUpperCase()}
            </button>
            <a className="button button-small" href={`/${lang}#contact`}>
              {t("nav.contactCta")} <ArrowRight size={15} />
            </a>
            <button
              className="menu-toggle"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={menu}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <HeroSection lang={lang} reducedMotion={reduceMotion} />
        <AboutSection />
        <SkillsSection
          filter={filter}
          onFilterChange={setFilter}
          reducedMotion={reduceMotion}
        />
        <ProjectsSection
          reducedMotion={reduceMotion}
          onProjectOpen={setProject}
        />
        <ExperienceSection />
        <ServicesSection reducedMotion={reduceMotion} />
        <ContactSection />
      </main>
      <footer className="footer">
        <div className="footer-top">
          <a href={`/${lang}#home`} className="brand">
            <span className="brand-mark">
              H<span>.</span>
            </span>
            <span>
              Hamza El Asly<small>SOFTWARE ENGINEER</small>
            </span>
          </a>
          <p>{t("footer.role")}</p>
          <div className="footer-social">
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <CodeXml />
            </a>
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>
            <a href={socials.email} aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Hamza El Asly. {t("footer.rights")}
          </span>
          <a href={`/${lang}#home`}>
            {t("footer.top")} <ArrowUp size={14} />
          </a>
        </div>
      </footer>
      {project !== null && (
        <Suspense fallback={null}>
          <ProjectModal projectIndex={project} onClose={closeProject} />
        </Suspense>
      )}
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
