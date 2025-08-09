import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Github,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Download,
  ExternalLink,
  FileDown,
  Sun,
  Moon,
  Globe,
  Loader2,
  Activity,
  Filter
} from "lucide-react";

import { FileText, Eye, X} from "lucide-react";

const PALETTES = {
  aurora: ["#10B981", "#6366F1"], // emerald → indigo
  sunset: ["#F97316", "#EF4444"], // orange → red
  ocean:  ["#06B6D4", "#3B82F6"], // cyan → blue
  candy:  ["#EC4899", "#8B5CF6"], // pink → violet
  lime:   ["#84CC16", "#06B6D4"], // lime → cyan
};

// ==========================
// CONFIG (personnalise ici)
// ==========================
const CONFIG = {
  name: "Raphaël Jeanningros",
  title: "Portfolio – Raphaël Jeanningros", // Titre de l'onglet
  taglineFR: "Ingénieur IA & Cyber sécurité (stage jusqu'en sept. 2025)",
  taglineEN: "AI & Cybersecurity Engineer (internship until Sept 2025)",
  locationFR: "Pau, France",
  locationEN: "Pau, France",
  email: "raphael.jeanningros@proton.me",
  phone: "+33 6 52 57 38 24",
  resumeUrl: "/assets/CV_Raphael_Jeanningros.pdf", // URL de ton PDF
  resumeEnUrl: "/assets/CV_Raphael_Jeanningros_EN.pdf", // CV EN (mets le fichier dans /public/assets)
  faviconUrl: "/assets/favicon.webp", // ton icône (SVG/PNG/WEBP/ICO)
  githubUser: "NobleBa",
  socials: {
    github: "https://github.com/NobleBa",
    linkedin: "https://www.linkedin.com/in/rapha%C3%ABl-jeanningros-89a535252",
    instagram: "https://www.instagram.com/raphaeljnrs",
  },
  languages: [
    { name: "Français", level: "Natif" },
    { name: "Anglais", level: "TOEIC 950/990" },
    { name: "Japonais", level: "Apprentissage JLPT N3" },
  ],
  skills: [
    "Pentest",
    "Kali Linux",
    "Forensic / OSINT",
    "Gouvernance cyber (ANSSI, ISO 27001/27005)",
    "IaC : Ansible, Terraform",
    "Python (TensorFlow, Keras)",
    "SQL",
    "Web : HTML, CSS, JS, PHP, React, Django, Angular",
    "C, C++",
    "ASM x64",
  ],
  documents: [
    {
      titleFR: "Article de recherche — Détection de texte généré",
      titleEN: "Research paper — Detecting LLM-generated text",
      descriptionFR: "Présentation de l'approche et résultats (2024).",
      descriptionEN: "Approach and results overview (2024).",
      fileUrl: "/assets/research_article.pdf"
    }
  ],
  experience: [
    {
      roleFR: "Ingénieur IA & Cyber sécurité (Stage)",
      roleEN: "AI & Cybersecurity Engineer (Intern)",
      company: "realtimeseismic",
      location: "Pau",
      periodFR: "Avril 2025 → Septembre 2025",
      periodEN: "April 2025 → September 2025",
      bulletsFR: [
        "Gouvernance de données conforme ANSSI / ISO 27001-2705",
        "Mise en place d'un nouveau pare-feu et durcissement réseau",
        "Pentest de validation des défenses",
      ],
      bulletsEN: [
        "Data governance aligned with ANSSI / ISO 27001-2705",
        "Deployed a new firewall and hardened the network",
        "Validation pentest of defenses",
      ],
    },
    {
      roleFR: "Chercheur en laboratoire (Machine Learning)",
      roleEN: "Research Intern (Machine Learning)",
      company: "BK BIET (Pilani, Inde)",
      periodFR: "Avril 2024 → Août 2024",
      periodEN: "April 2024 → August 2024",
      bulletsFR: [
        "Conception de modèles pour détecter du texte généré par LLM",
        "Rédaction & publication d'un article de recherche",
      ],
      bulletsEN: [
        "Built models to detect LLM-generated text",
        "Drafted & published a research paper",
      ],
    },
    {
      roleFR: "Développeur Web (Front)",
      roleEN: "Frontend Web Developer",
      company: "Meanings For You (Pau)",
      periodFR: "Juin 2023 → Août 2023",
      periodEN: "June 2023 → August 2023",
      bulletsFR: ["Adaptation et modification d'applications front pour les besoins métiers"],
      bulletsEN: ["Adapted and modified frontend apps for business needs"],
    },
  ],
  education: [
    {
      diplomaFR: "Master (Génie informatique) — IA & Cybersécurité",
      diplomaEN: "Master (Computer Engineering) — AI & Cybersecurity",
      school: "CY Tech (Pau)",
      periodFR: "2022 → 2025",
      periodEN: "2022 → 2025",
    },
    {
      diplomaFR: "Classe prépa TSI",
      diplomaEN: "Preparatory Class TSI",
      school: "Lycée Louis Rascol (Albi)",
      periodFR: "2020 → 2022",
      periodEN: "2020 → 2022",
    },
    {
      diplomaFR: "Baccalauréat STI2D (SIN) — Mention Bien",
      diplomaEN: "French High School Diploma STI2D (SIN) — Honors",
      school: "Lycée Louis Rascol (Albi)",
      periodFR: "2020",
      periodEN: "2020",
    },
  ],
};

// ==========================
// i18n minimaliste
// ==========================
const STR = {
  fr: {
    profil: "Profil",
    experience: "Expérience",
    projets: "Projets",
    competences: "Compétences",
    formations: "Formations",
    contact: "Contact",
    telechargerCV: "Télécharger le CV",
    voirDepots: "Voir tous les dépôts",
    renseigneGithub:
      "Renseigne CONFIG.githubUser pour charger automatiquement tes dépôts publics depuis GitHub.",
    langues: "Langues",
    email: "Email",
    telephone: "Téléphone",
    now: "Actuellement",
    documents: "Documents",
    apercu: "Aperçu",
    telecharger: "Télécharger PDF",
    telechargerCVEN: "Télécharger le CV (EN)",
    ouvrirOnglet: "Ouvrir dans un onglet",
    aucunDoc: "Aucun document pour le moment.",
  },
  en: {
    profil: "Profile",
    experience: "Experience",
    projets: "Projects",
    competences: "Skills",
    formations: "Education",
    contact: "Contact",
    telechargerCV: "Download CV",
    voirDepots: "See all repositories",
    renseigneGithub:
      "Fill CONFIG.githubUser to auto-load your public GitHub repositories.",
    langues: "Languages",
    email: "Email",
    telephone: "Phone",
    now: "Now",
    documents: "Documents",
    apercu: "Preview",
    telecharger: "Download PDF",
    telechargerCVEN: "Download CV (EN)",
    ouvrirOnglet: "Open in new tab",
    aucunDoc: "No document yet.",
  },
};

const LANG_LABELS = {
  fr: { Français: "Français", Anglais: "Anglais", Japonais: "Japonais" },
  en: { Français: "French",   Anglais: "English",  Japonais: "Japanese" },
};

const LEVEL_LABELS = {
  fr: {
    Native: "Natif",
    "TOEIC 950/990": "TOEIC 950/990",
    "Studying JLPT N3": "Apprentissage JLPT N3",
  },
  en: {
    Natif: "Native",
    "TOEIC 950/990": "TOEIC 950/990",
    "Apprentissage JLPT N3": "Studying JLPT N3",
  },
};

// ==========================
// Animations
// ==========================
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};
const tap = { scale: 0.98 };

// ==========================
// Tilt Card (parallax 3D léger)
// ==========================
function Tilt({ children, className = "", maxRotate = 6 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useTransform(y, [-50, 50], [maxRotate, -maxRotate]);
  const ry = useTransform(x, [-50, 50], [-maxRotate, maxRotate]);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  function onMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    x.set((px / (rect.width / 2)) * 50);
    y.set((py / (rect.height / 2)) * 50);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ==========================
// Helpers UI (scroll snap + section active)
// ==========================
const Section = ({ id, title, children }) => (
  <motion.section
    id={id}
    className="snap-start scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    variants={stagger}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-100px" }}
  >
    <motion.h2
      className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6"
      variants={fadeUp}
    >
      {title}
    </motion.h2>
    {children}
  </motion.section>
);

const Card = ({ children, className = "" }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-100px" }}
    className={`relative rounded-2xl border border-black/10 dark:border-white/10 p-5 backdrop-blur bg-white/80 dark:bg-slate-800/70 shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all hover:shadow-lg hover:ring-2 hover:ring-emerald-400/40 dark:hover:ring-indigo-400/40 hover:ring-offset-1 hover:ring-offset-white dark:hover:ring-offset-slate-900 ${className}`}
  >
    {children}
  </motion.div>
);

// ==========================
// GitHub (repos + activity)
// ==========================
function useGithubRepos(user) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    let aborted = false;

    const cacheKey = `gh:${user}:repos:v1`;
    const fromCache = localStorage.getItem(cacheKey);
    if (fromCache) {
      try {
        const { ts, data } = JSON.parse(fromCache);
        // 15 minutes de cache
        if (Date.now() - ts < 15 * 60 * 1000) setRepos(data);
      } catch {}
    }

    async function load() {
      setLoading(true);
      setError("");
      try {
        const endpoint = `https://api.github.com/users/${user}/repos?per_page=100&sort=updated&type=owner`;
        const res = await fetch(endpoint, {
          headers: { Accept: "application/vnd.github+json" },
        });

        if (!res.ok) {
          if (res.status === 403) {
            throw new Error(
              "GitHub API rate limit atteinte. Réessaie dans quelques minutes (ou ajoute un token côté serveur)."
            );
          }
          throw new Error("Impossible de charger les dépôts GitHub.");
        }

        const base = await res.json();

        // Limiter les requêtes languages pour éviter le rate limit
        const pick = base.slice(0, 24); // ajuste si besoin
        const rest = base.slice(24);

        const enriched = await Promise.allSettled(
          pick.map(async (repo) => {
            try {
              const r = await fetch(repo.languages_url, {
                headers: { Accept: "application/vnd.github+json" },
              });
              const langs = r.ok ? await r.json() : {};
              return { ...repo, __langs: Object.keys(langs) };
            } catch {
              return { ...repo, __langs: [] };
            }
          })
        );

        const withLangs = [
          ...enriched
            .filter((x) => x.status === "fulfilled")
            .map((x) => x.value),
          ...enriched
            .filter((x) => x.status === "rejected")
            .map((_, i) => ({ ...pick[i], __langs: [] })),
          ...rest.map((r) => ({ ...r, __langs: [] })),
        ];

        if (!aborted) {
          setRepos(withLangs);
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ ts: Date.now(), data: withLangs })
          );
        }
      } catch (e) {
        if (!aborted) setError(e.message || "Erreur réseau.");
      } finally {
        if (!aborted) setLoading(false);
      }
    }

    load();
    return () => {
      aborted = true;
    };
  }, [user]);

  return { repos, loading, error };
}


function useGithubActivity(user) {
  const [events, setEvents] = useState([]);
  useEffect(() => {
    if (!user) return;
    fetch(`https://api.github.com/users/${user}/events/public?per_page=10`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setEvents(data))
      .catch(() => setEvents([]));
  }, [user]);
  return events;
}

const RepoCard = ({ repo }) => (
  <Tilt className="h-full">
    <Card className="h-full flex flex-col min-h-[220px]">
      <div className="flex-1">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="text-lg font-semibold hover:underline flex items-center gap-2 text-slate-900 dark:text-white"
        >
          {repo.name} <ExternalLink size={16} />
        </a>
        {repo.description && (
          <p className="text-sm mt-1 text-slate-700 dark:text-slate-300 line-clamp-3">
            {repo.description}
          </p>
        )}
        {(repo.__langs?.length > 0 || repo.language) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {repo.language && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-slate-700 dark:text-slate-200">
                {repo.language}
              </span>
            )}
            {repo.__langs?.slice(0, 5).map((l) => (
              <span
                key={l}
                className="text-[11px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-slate-700 dark:text-slate-200"
              >
                {l}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="mt-3 text-xs flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400">
        <span>⭐ {repo.stargazers_count}</span>
        <span>🔄 {new Date(repo.updated_at).toLocaleDateString()}</span>
      </div>
    </Card>
  </Tilt>
);

// ==========================
// Theme, Lang & Section Active
// ==========================
function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return [theme, setTheme];
}

function useLang() {
  const [lang, setLang] = useState(
    () => localStorage.getItem("lang") || (navigator.language?.startsWith("fr") ? "fr" : "en")
  );
  useEffect(() => localStorage.setItem("lang", lang), [lang]);
  return [lang, setLang];
}

function usePalette() {
  const [palette, setPalette] = useState(
    () => localStorage.getItem("palette") || (CONFIG.palette || "aurora")
  );
  useEffect(() => localStorage.setItem("palette", palette), [palette]);
  const colors = PALETTES[palette] || PALETTES.aurora;
  return [palette, setPalette, colors];
}


function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.1, 0.5, 1] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids.join(",")]);
  return active;
}

// ==========================
// Main Component
// ==========================
export default function Portfolio() {
  const [theme, setTheme] = useTheme();
  const [lang, setLang] = useLang();
  const T = STR[lang];
  const [palette, setPalette, COLORS] = usePalette();
  const sections = ["about", "experience", "projects", "documents", "skills", "education", "contact"];
  const active = useActiveSection(sections);

  const { repos, loading, error } = useGithubRepos(CONFIG.githubUser);
  const activity = useGithubActivity(CONFIG.githubUser);
  const year = new Date().getFullYear();
  const [pdfPreview, setPdfPreview] = useState(null); // string | null

  // --- Contact helpers ---
  const cleanPhone = CONFIG.phone.replace(/\D/g, ""); // ex: "33652573824"
  const waText = encodeURIComponent(
    lang === "fr"
      ? "Bonjour Raphaël, je viens de votre portfolio 🙂"
      : "Hi Raphaël, reaching out from your portfolio 🙂"
  );
  const waLink = `https://wa.me/${cleanPhone}?text=${waText}`;

  const downloadVCard = () => {
    const fullName = CONFIG.name;
    const [first = "", ...rest] = fullName.split(" ");
    const last = rest.join(" ");
    const org = ""; // mets ta boîte/école si tu veux
    const title = lang === "fr" ? CONFIG.taglineFR : CONFIG.taglineEN;
    const city = lang === "fr" ? CONFIG.locationFR : CONFIG.locationEN;

    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${last};${first};;;`,
      `FN:${fullName}`,
      `EMAIL;TYPE=INTERNET,PREF:${CONFIG.email}`,
      `TEL;TYPE=CELL:${cleanPhone}`,
      `ADR;TYPE=WORK:;;${city};;;;`,
      `ORG:${org}`,
      `TITLE:${title}`,
      CONFIG.githubUser ? `URL:https://github.com/${CONFIG.githubUser}` : "",
      "END:VCARD",
    ].filter(Boolean).join("\n");

    const blob = new Blob([vcf], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fullName.replace(/\s+/g, "_")}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };


  // ===== Toolbar state for projects =====
  const [filterLang, setFilterLang] = useState("All");
  const [sort, setSort] = useState("updated"); // updated | stars | name

  const languages = useMemo(() => {
    const set = new Set();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
      (r.__langs || []).forEach((l) => set.add(l));
    });
    return ["All", ...Array.from(set).sort((a, b) => String(a).localeCompare(String(b)))];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const base = filterLang === "All" ? repos : repos.filter((r) => r.language === filterLang || r.__langs?.includes(filterLang));
    const arr = [...base];
    if (sort === "updated") arr.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    if (sort === "stars") arr.sort((a, b) => b.stargazers_count - a.stargazers_count);
    if (sort === "name") arr.sort((a, b) => a.name.localeCompare(b.name));
    return arr;
  }, [repos, filterLang, sort]);

  // Titre & favicon + manifest PWA
  useEffect(() => {
    document.title = CONFIG.title;
    if (CONFIG.faviconUrl) {
      let link = document.querySelector("link[rel='icon']");
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "icon");
        document.head.appendChild(link);
      }
      link.setAttribute("href", CONFIG.faviconUrl);
    }
    const manifest = {
      name: CONFIG.title,
      short_name: "Portfolio",
      start_url: ".",
      display: "standalone",
      background_color: theme === "dark" ? "#0f172a" : "#ffffff",
      theme_color: theme === "dark" ? "#0f172a" : "#0ea5e9",
      icons: [{ src: CONFIG.faviconUrl, sizes: "512x512", type: "image/webp", purpose: "any" }],
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
    const url = URL.createObjectURL(blob);
    let m = document.querySelector("link[rel='manifest']");
    if (!m) {
      m = document.createElement("link");
      m.rel = "manifest";
      document.head.appendChild(m);
    }
    m.href = url;
    return () => URL.revokeObjectURL(url);
  }, [theme]);

  const tagline = lang === "fr" ? CONFIG.taglineFR : CONFIG.taglineEN;
  const location = lang === "fr" ? CONFIG.locationFR : CONFIG.locationEN;

  const nav = useMemo(
    () => [
      { id: "about", label: T.profil },
      { id: "experience", label: T.experience },
      { id: "projects", label: T.projets },
      { id: "skills", label: T.competences },
      { id: "education", label: T.formations },
      { id: "contact", label: T.contact },
      { id: "documents", label: T.documents },
    ],
    [T]
  );

  // Fond animé selon section
  const bgBySection = {
    about:
      "from-emerald-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800",
    experience:
      "from-sky-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800",
    projects:
      "from-indigo-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800",
    skills:
      "from-amber-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800",
    education:
      "from-rose-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800",
    contact:
      "from-teal-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800",
  };

  return (
    <div
      style={{ scrollBehavior: "smooth" }}
      className={`relative min-h-screen text-slate-900 dark:text-white bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] ${bgBySection[active]} transition-colors duration-500`}
    >
      {/* animated grid background */}
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-20">
        <motion.div className="absolute inset-0 [background-image:linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:[background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:40px_40px]" animate={{ backgroundPosition: ["0px 0px", "40px 40px"] }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} />
      </motion.div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-slate-900/70 border-b border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight flex items-center gap-2">
            <motion.span
              className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.75)]"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[1]})` }}
            >
              {CONFIG.name}
            </span>

          </a>
          <nav className="hidden sm:flex items-center gap-3 text-sm text-slate-700 dark:text-white/80">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative px-2 py-1 hover:text-black dark:hover:text-white ${active === n.id ? 'font-semibold' : ''}`}
              >
                {n.label}
                {active === n.id && (
                  <span
                    className="absolute left-0 right-0 -bottom-1 h-[3px] rounded-full"
                    style={{ backgroundImage: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[1]})` }}
                  />
                )}
              </a>
            ))}

            {/* Choix de palette */}
            <div className="hidden md:flex items-center gap-1 ml-2">
              {Object.entries(PALETTES).map(([key, arr]) => (
                <button
                  key={key}
                  onClick={() => setPalette(key)}
                  title={key}
                  className={`h-6 w-6 rounded-full border border-black/10 dark:border-white/10 ${palette===key? 'ring-2 ring-offset-1 ring-offset-white dark:ring-offset-slate-900' : ''}`}
                  style={{ backgroundImage: `linear-gradient(90deg, ${arr[0]}, ${arr[1]})` }}
                />
              ))}
            </div>

            <button
              aria-label="Language"
              onClick={() => setLang((l) => (l === "fr" ? "en" : "fr"))}
              className="inline-flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/20 px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <Globe size={18} /> {lang.toUpperCase()}
            </button>
            <button
              aria-label="Theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="inline-flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/20 px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            {CONFIG.socials.linkedin && (
              <a
                href={CONFIG.socials.linkedin}
                className="hover:text-black dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            )}
            {CONFIG.socials.github && (
              <a
                href={CONFIG.socials.github}
                className="hover:text-black dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* Wrapper scroll snap */}
      <div className="snap-y snap-mandatory">
        {/* Hero */}
        <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight bg-clip-text text-transparent"
                style={{ backgroundImage: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[1]})` }}
              >
                {CONFIG.name}
              </motion.h1>
              <motion.p
                className="mt-3 text-lg text-slate-700 dark:text-white/80"
                variants={fadeUp}
                initial="hidden"
                animate="show"
              >
                {lang === "fr" ? CONFIG.taglineFR : CONFIG.taglineEN}
              </motion.p>
              <motion.div
                className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-700 dark:text-white/80"
                variants={stagger}
                initial="hidden"
                animate="show"
              >
                <motion.span className="inline-flex items-center gap-2" variants={fadeUp}>
                  <MapPin size={16} /> {lang === "fr" ? CONFIG.locationFR : CONFIG.locationEN}
                </motion.span>
                <motion.a
                  className="inline-flex items-center gap-2 hover:underline"
                  href={`mailto:${CONFIG.email}`}
                  variants={fadeUp}
                >
                  <Mail size={16} /> {CONFIG.email}
                </motion.a>
                <motion.a
                  className="inline-flex items-center gap-2 hover:underline"
                  href={`tel:${CONFIG.phone.replaceAll(" ", "")}`}
                  variants={fadeUp}
                >
                  <Phone size={16} /> {CONFIG.phone}
                </motion.a>
              </motion.div>
              <motion.div className="mt-6 flex gap-3" variants={stagger} initial="hidden" animate="show">
                {CONFIG.resumeUrl && (
                  <motion.a
                    href={CONFIG.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl text-white px-4 py-2 font-medium shadow hover:shadow-lg active:scale-[0.98]"
                    style={{ backgroundImage: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[1]})` }}
                    whileTap={tap}
                    variants={fadeUp}
                  >
                    <Download size={18} /> {T.telechargerCV}
                  </motion.a>
                )}
                {CONFIG.resumeEnUrl && (
                  <motion.a
                    href={CONFIG.resumeEnUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/20 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                    whileTap={tap}
                    variants={fadeUp}
                  >
                    <FileDown size={18} /> {T.telechargerCVEN}
                  </motion.a>
                )}

                {CONFIG.socials.linkedin && (
                  <motion.a
                    href={CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/20 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                    whileTap={tap}
                    variants={fadeUp}
                  >
                    <Linkedin size={18} /> LinkedIn
                  </motion.a>
                )}

                {CONFIG.socials.github && (
                  <motion.a
                    href={CONFIG.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/20 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                    whileTap={tap}
                    variants={fadeUp}
                  >
                    <Github size={18} /> GitHub
                  </motion.a>
                )}
                
              </motion.div>
            </div>
            <Card className="md:col-span-1">
              <h3 className="font-semibold mb-2">{T.langues}</h3>
              <ul className="space-y-1 text-sm text-slate-700 dark:text-white/80">
                {CONFIG.languages.map((l) => (
                  <li key={l.name} className="flex justify-between">
                    <span>{(LANG_LABELS[lang] && LANG_LABELS[lang][l.name]) || l.name}</span>
                    <span>{(LEVEL_LABELS[lang] && LEVEL_LABELS[lang][l.level]) || l.level}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* About */}
        <Section id="about" title={T.profil}>
          <Card>
            <p className="text-slate-800 dark:text-white/85">
              {lang === "fr"
                ? "Étudiant en dernière année à CY Tech, spécialisé en IA et cybersécurité. Intéressé par le pentest, la gouvernance cyber, et l'automatisation (IaC)."
                : "Final-year student at CY Tech, specialized in AI and cybersecurity. Interests: pentesting, cyber governance, and automation (IaC)."}
            </p>
          </Card>
        </Section>

        {/* Experience */}
        <Section id="experience" title={T.experience}>
          <div className="grid md:grid-cols-2 gap-4">
            {CONFIG.experience.map((xp, i) => (
              <Card key={i}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{lang === "fr" ? xp.roleFR : xp.roleEN}</h3>
                    <p className="text-slate-600 dark:text-white/70 text-sm">
                      {xp.company}
                      {xp.location ? ` — ${xp.location}` : ""}
                    </p>
                    <p className="text-slate-500 dark:text-white/60 text-xs mt-1">
                      {lang === "fr" ? xp.periodFR : xp.periodEN}
                    </p>
                  </div>
                </div>
                <ul className="mt-3 list-disc list-inside text-sm text-slate-700 dark:text-white/80 space-y-1">
                  {(lang === "fr" ? xp.bulletsFR : xp.bulletsEN)?.map((b, j) => (
                    <motion.li key={j} variants={fadeUp}>
                      {b}
                    </motion.li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* Projects Section */}
        <section id="projects" className="snap-start flex flex-col justify-center px-8 py-16 max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
            <h2
              className="text-3xl font-extrabold bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[1]})` }}
            >
              {T.projets}
            </h2>
            {repos.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-sm opacity-70 mr-1"><Filter className="inline-block mr-1" size={14}/>Lang</div>
                <div className="flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <button key={l} onClick={() => setFilterLang(l)} className={`px-3 py-1.5 rounded-full text-sm border transition ${filterLang===l ? 'bg-emerald-500 text-white border-emerald-500' : 'border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10'}`}>
                      {l}
                    </button>
                  ))}
                </div>
                <select value={sort} onChange={(e)=>setSort(e.target.value)} className="ml-2 rounded-lg border border-black/10 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 px-2 py-1 text-sm">
                  <option value="updated">Recent</option>
                  <option value="stars">Stars</option>
                  <option value="name">Name</option>
                </select>
              </div>
            )}
          </div>

          {loading && <Loader2 className="animate-spin" />}
          {error && <p className="text-red-600 dark:text-red-300">{error}</p>}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        </section>

        {/* Documents / Publications */}
        <Section id="documents" title={T.documents}>
          {(!CONFIG.documents || CONFIG.documents.length === 0) ? (
            <Card>
              <p className="text-sm text-slate-600 dark:text-slate-300">{T.aucunDoc}</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONFIG.documents.map((doc, i) => (
                <Card key={i} className="h-full flex flex-col min-h-[220px]">
                  <div className="flex-1">
                    <div className="text-lg font-semibold flex items-center gap-2 text-slate-900 dark:text-white">
                      <FileText size={18} />
                      {lang === 'fr' ? (doc.titleFR || doc.titleEN) : (doc.titleEN || doc.titleFR)}
                    </div>
                    {(doc.descriptionFR || doc.descriptionEN) && (
                      <p className="text-sm mt-2 text-slate-700 dark:text-slate-300">
                        {lang === 'fr' ? (doc.descriptionFR || doc.descriptionEN) : (doc.descriptionEN || doc.descriptionFR)}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => setPdfPreview(doc.fileUrl)}
                      className="inline-flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/20 px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <Eye size={16} /> {T.apercu}
                    </button>
                    <a
                      href={doc.fileUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-lg text-white px-3 py-1.5 font-medium"
                      style={{ backgroundImage: `linear-gradient(90deg, ${COLORS?.[0] || '#10B981'}, ${COLORS?.[1] || '#6366F1'})` }}
                    >
                      <FileDown size={16} /> {T.telecharger}
                    </a>
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/20 px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <ExternalLink size={16} /> {T.ouvrirOnglet}
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Section>

        {/* Skills */}
        <Section id="skills" title={T.competences}>
          <Card>
            <motion.ul
              className="flex flex-wrap gap-2"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {CONFIG.skills.map((s) => (
                <motion.li
                  key={s}
                  className="text-sm px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10"
                  variants={fadeUp}
                  whileHover={{ y: -2 }}
                >
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </Card>
        </Section>

        {/* Education */}
        <Section id="education" title={T.formations}>
          <div className="grid md:grid-cols-2 gap-4">
            {CONFIG.education.map((e, i) => (
              <Card key={i}>
                <h3 className="font-semibold">{lang === "fr" ? e.diplomaFR : e.diplomaEN}</h3>
                <p className="text-slate-600 dark:text-white/70 text-sm">{e.school}</p>
                <p className="text-slate-500 dark:text-white/60 text-xs mt-1">
                  {lang === "fr" ? e.periodFR : e.periodEN}
                </p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title={T.contact}>
          <Card>
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Colonne 1 : liens rapides stylés */}
              <div className="space-y-3">
                <a
                  className="group inline-flex items-center gap-5 rounded-xl border border-black/10 dark:border-white/20 bg-white/70 dark:bg-slate-900/50 px-4 py-2 shadow hover:shadow-md hover:ring-2 hover:ring-emerald-400/30 transition"
                  href={`mailto:${CONFIG.email}`}
                >
                  <Mail className="text-emerald-500" size={18} />
                  <span className="group-hover:underline">{T.email}: {CONFIG.email}</span>
                </a>

                <a
                  className="group inline-flex items-center gap-5 rounded-xl border border-black/10 dark:border-white/20 bg-white/70 dark:bg-slate-900/50 px-4 py-2 shadow hover:shadow-md hover:ring-2 hover:ring-sky-400/30 transition"
                  href={`tel:${CONFIG.phone.replaceAll(" ", "")}`}
                >
                  <Phone className="text-sky-500" size={18} />
                  <span className="group-hover:underline">{T.telephone}: {CONFIG.phone}</span>
                </a>

                {CONFIG.socials.linkedin && (
                  <a
                    className="group inline-flex items-center gap-5 rounded-xl border border-black/10 dark:border-white/20 bg-white/70 dark:bg-slate-900/50 px-4 py-2 shadow hover:shadow-md hover:ring-2 hover:ring-sky-400/30 transition"
                    href={CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin className="text-sky-500" size={18} />
                    <span className="group-hover:underline">LinkedIn</span>
                  </a>
                )}

                {CONFIG.socials.github && (
                  <a
                    className="group inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/20 bg-white/70 dark:bg-slate-900/50 px-4 py-2 shadow hover:shadow-md hover:ring-2 hover:ring-gray-400/30 transition"
                    href={CONFIG.socials.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="text-black dark:text-white" size={18} />
                    <span className="group-hover:underline">GitHub</span>
                  </a>
                )}
              </div>

              {/* Colonne 2 : actions vCard / WhatsApp */}
              <div className="space-y-3">
                <button
                  onClick={downloadVCard}
                  className="inline-flex items-center gap-2 rounded-xl text-white px-4 py-2 font-medium shadow hover:shadow-lg active:scale-[0.98]"
                  style={{ backgroundImage: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[1]})`, marginRight: "10px" }}
                >
                  <FileDown size={18} />
                  Télécharger ma vCard (.vcf)
                </button>

                <a
                  href={`mailto:${CONFIG.email}?subject=${encodeURIComponent('Contact – ' + CONFIG.name)}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/20 bg-white/70 dark:bg-slate-900/50 px-4 py-2 shadow hover:shadow-md hover:ring-2 hover:ring-emerald-400/30 transition"
                >
                  <ExternalLink size={18} />
                  Ouvrir mon client mail
                </a>
              </div>
            </div>
          </Card>
        </Section>
      </div>

      {/* Gradient blobs animés */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        className="pointer-events-none fixed -z-10 inset-0"
      >
        <motion.div
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl bg-emerald-500/40"
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full blur-3xl bg-indigo-500/30"
          animate={{ x: [0, -30, 10, 0], y: [0, 20, -15, 0] }}
          transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
        />
      </motion.div>
      {/* PDF Preview Modal */}
      {pdfPreview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60"
          onClick={() => setPdfPreview(null)}
        >
          <div
            className="relative w-full max-w-5xl h-[80vh] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden"
            onClick={(e)=>e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-black/10 dark:bg-white/10 px-3 py-1.5"
              onClick={() => setPdfPreview(null)}
            >
              <X size={16}/> Close
            </button>
            <iframe
              title="PDF preview"
              src={`${pdfPreview}#toolbar=1&navpanes=0`}
              className="w-full h-full"
            />
          </div>
        </div>
      )}


      {/* Footer */}
      <footer className="border-t border-black/10 dark:border-white/10 py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-slate-600 dark:text-white/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {year} {CONFIG.name}</p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            React + Tailwind • GitHub Pages / Netlify / Vercel
          </motion.p>
        </div>
      </footer>
    </div>
  );
}
