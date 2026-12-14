import { useEffect, useRef, useState } from "react";
import copyIcon from "./assets/copy-solid-full.svg";
import githubIcon from "./assets/github-brands-solid-full.svg";
import Eazul from "./assets/Eazul.png";
import parkingdesk from "./assets/parkingdesk.png";
import warrunning from "./assets/warrunning.png";
import cvdiego from "./assets/CVDIEGO2026act.pdf";
import avatar from "./assets/avatar.png";
import htmlIcon from "./assets/icons/html5.png";
import cssIcon from "./assets/icons/css.png";
import jsIcon from "./assets/icons/js.svg";
import flutterIcon from "./assets/icons/flutter.svg";
import dartIcon from "./assets/icons/dart.svg";
import firebaseIcon from "./assets/icons/firebase.svg";
import mobileIcon from "./assets/icons/mobile.svg";
import figmaIcon from "./assets/icons/figma.svg";
import reactIcon from "./assets/icons/react.svg";
import vscIcon from "./assets/icons/vsc.svg";

const SECTIONS = [
  { id: "inicio", key: "inicio" },
  { id: "sobre-mi", key: "sobreMi" },
  { id: "portfolio", key: "portfolio" },
  { id: "certificaciones", key: "certificaciones" },
  { id: "skills", key: "skills" },
];

const PROJECTS = [
  {
    id: "estacionamiento-azul",
    title: "Estacionamiento Azul",
    description: {
      es: "App web para gestionar plazas de parking, tiempos y ocupación en tiempo real, adaptada para móviles.",
      en: "Mobile-friendly web app to manage parking spaces, parking times and occupancy in real time.",
    },
    image: Eazul,
    tags: ["flutter", "dart", "firebase", "mobile"],
    github: "https://github.com/diegovalentini/estacionamiento-azul",
  },
  {
    id: "parkingdesk",
    title: "ParkingDesk",
    description: {
      es: "Plataforma web para la gestión de estacionamientos, con control de plazas, vehículos, cobros, usuarios y reportes.",
      en: "Web platform for parking management, with control of spaces, vehicles, payments, users and reports.",
    },
    image: parkingdesk,
    tags: ["react", "firebase", "javascript"],
    github: "https://github.com/diegovalentini/parkingdesk",
    githubRel: "noopener noreferrer",
  },
  {
    id: "War-Running",
    title: "WarRunning",
    description: {
      es: "App de running donde conquistas zonas al completar recorridos. Actualmente en desarrollo.",
      en: "Running app where you conquer areas by completing routes. Currently in development.",
    },
    image: warrunning,
    tags: ["flutter", "dart", "firebase"],
  },
];

const CERTIFICATIONS = [
  {
    id: "freecodecamp-python",
    title: "Python Developer Certification",
    issuer: "freeCodeCamp",
    date: { es: "Octubre 2026", en: "October 2026" },
    description: {
      es: "Certificación de aproximadamente 300 horas enfocada en Python, programación orientada a objetos, estructuras de datos, algoritmos y resolución de problemas.",
      en: "Certification covering approximately 300 hours of training in Python, object-oriented programming, data structures, algorithms and problem solving.",
    },
    tags: ["Python", "OOP", "Data Structures", "Algorithms"],
    url: "https://freecodecamp.org/certification/diegovalentini/python-v9",
  },
   {
    id: "freecodecamp-Relational-Database",
    title: "Relational Database V8 Certification",
    issuer: "freeCodeCamp",
    date: { es: "Diciembre 2026", en: "December 2026" },
    description: {
      es: "Certificación de aproximadamente 300 horas enfocada en bases de datos relacionales, SQL, modelado de datos y optimización de consultas.",
      en: "Certification covering approximately 300 hours of training in relational databases, SQL, data modeling and query optimization.",
    },
    tags: ["Relational Databases", "SQL", "Data Modeling", "Query Optimization"],
    url: "https://www.freecodecamp.org/certification/diegovalentini/relational-database-v8",
  },
];

const TECH_META = {
  html:     { label: "HTML5",      className: "tech-html",     icon: htmlIcon },
  css:      { label: "CSS3",       className: "tech-css",      icon: cssIcon },
  javascript: { label: "JavaScript", className: "tech-js",     icon: jsIcon },
  react:    { label: "React",      className: "tech-react" },
  flutter:  { label: "Flutter",    className: "tech-flutter",  icon: flutterIcon },
  dart:     { label: "Dart",       className: "tech-dart",     icon: dartIcon },
  firebase: { label: "Firebase",   className: "tech-firebase", icon: firebaseIcon },
  mobile:   { label: "Mobile",     className: "tech-mobile" , icon: mobileIcon },  
  };


const TEXTS = {
  es: {
    menu: {
      inicio: "INICIO",
      sobreMi: "SOBRE MÍ",
      portfolio: "PROYECTOS",
      certificaciones: "CERTIFICACIONES",
      skills: "SKILLS",
    },
    heroDescription:
      "BIENVENIDOS A MI PORTAFOLIO COMO DESARROLLADOR TRAINEE.",
    contactPrefix:
      "Si quieres ponerte en contacto conmigo escríbeme a",
    cvButton: "Descarga mi CV",
    sections: {
      sobreMiTitle: "Sobre mí",
      sobreMiP1:
        "Soy un desarrollador apasionado por la tecnología, con un enfoque constante en aprender, mejorar y crear soluciones digitales eficientes. Me motiva transformar ideas en productos funcionales y aportar valor real mediante el uso de conocimientos prácticos en desarrollo de software.",
      sobreMiP2:
        "Aunque no cuento con estudios formales en desarrollo, llevo más de tres años aprendiendo de forma autodidacta, creando sitios web y desarrollando aplicaciones. A lo largo de este camino siempre he sido capaz de resolver los problemas que se presentan, y considero que mi mayor fortaleza es precisamente esa: la capacidad de encontrar soluciones y enfrentar cualquier desafío técnico con determinación.",
      portfolioTitle: "Proyectos",
      certificationsTitle: "Certificaciones",
      certificateButton: "VER CERTIFICADO",
      skillsTitle: "Skills",
      skillsLanguages: "Lenguajes de programación",
      skillsFrameworks: "Frameworks y librerías",
      skillsTools: "Software y herramientas",
      skillsLearning: "Estoy aprendiendo",
      skillsLearningItems: [
        "Profundizar en React para front-end.",
        "Buenas prácticas con Firebase (auth, reglas, Firestore).",
        "Mejorar diseño de interfaces y UX.",
        "Todo lo relacionado con backend, API REST y bases de datos.",
      ],
      skillsP:
        "Tecnologías que manejo: Flutter, Dart, React, Firebase, HTML, CSS, JavaScript, etc.",
    },
  },
  en: {
    menu: {
      inicio: "HOME",
      sobreMi: "ABOUT ME",
      portfolio: "PROJECTS",
      certificaciones: "CERTIFICATIONS",
      skills: "SKILLS",
    },
    heroDescription:
      "WELCOME TO MY PORTFOLIO AS A TRAINEE DEVELOPER.",
    contactPrefix:
      "If you want to get in touch, email me at",
    cvButton: "Download my CV",
    sections: {
      sobreMiTitle: "About me",
      sobreMiP1:
        "I'm a developer passionate about technology, always focused on learning, improving and building efficient digital solutions. I enjoy turning ideas into functional products and bringing real value through hands-on software development.",
      sobreMiP2:
        "Even though I don't have formal studies, I've been learning on my own for more than two years, building websites and apps. Along this path I've always managed to solve the problems that appear, and I consider my biggest strength to be exactly that: the ability to find solutions and face any technical challenge with determination.",
      portfolioTitle: "Projects",
      certificationsTitle: "Certifications",
      certificateButton: "VIEW CERTIFICATE",
      skillsTitle: "Skills",
      skillsLanguages: "Programming languages",
      skillsFrameworks: "Frameworks and libraries",
      skillsTools: "Software and tools",
      skillsLearning: "Currently learning",
      skillsLearningItems: [
        "Deepening my knowledge of React for front-end development.",
        "Best practices with Firebase (auth, rules, Firestore).",
        "Improving interface design and UX.",
        "All about backend, REST API and databases.",
      ],
      skillsP:
        "Technologies I work with: Flutter, Dart, React, Firebase, HTML, CSS, JavaScript, etc.",
    },
  },
};

function App() {
  const email = "diego_valentini16@hotmail.com";

  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [lang, setLang] = useState("es");

  const t = TEXTS[lang];

  const sectionRefs = useRef({});

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (error) {
      console.error("No se pudo copiar el email", error);
    }
  };

const handleNavClick = (id) => {
  const el = sectionRefs.current[id];

  if (id === "inicio") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (el) {
    // Offset distinto para que Proyectos quede mejor encuadrado
    const baseOffset = 80;
    const portfolioOffset = 40;

    const offset = id === "portfolio" ? portfolioOffset : baseOffset;

    // Posición en el documento, independiente del contenedor relativo en móvil.
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: y < 0 ? 0 : y,
      behavior: "smooth",
    });
  }
};

  // Efecto de máquina de escribir en bucle, dependiente del idioma
  useEffect(() => {
    const element = document.getElementById("typing-text");
    if (!element) return;

    const phrasesByLang = {
      es: [
        "EN LA RUTA DE SER UN DESARROLLADOR",
        "EN LA RUTA DE SER UN PROGRAMADOR",
        "EN LA RUTA DE SER UN APRENDIZ",
        "EN LA RUTA DE SER UN FREELANCER",
      ],
      en: [
        "ON THE WAY TO BECOME A DEVELOPER",
        "ON THE WAY TO BECOME A PROGRAMMER",
        "ON THE WAY TO BECOME A LEARNER",
        "ON THE WAY TO BECOME A FREELANCER",
      ],
    };

    const phrases = phrasesByLang[lang] || phrasesByLang.es;

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;

    const type = () => {
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        element.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
          deleting = true;
          timeoutId = setTimeout(type, 1200);
          return;
        }
      } else {
        charIndex--;
        element.textContent = current.slice(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timeoutId = setTimeout(type, 500);
          return;
        }
      }

      timeoutId = setTimeout(type, deleting ? 50 : 80);
    };

    type();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [lang]);

  // Observa qué sección está en pantalla
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        threshold: 0.3,
      }
    );

    SECTIONS.forEach((section) => {
      const el = sectionRefs.current[section.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      {/* SIDEBAR IZQUIERDA */}
      <aside className="sidebar">
        <div className="avatar">
          <img src={avatar} alt="avatar" className="avatar-img" />
        </div>

        <nav className="sidebar-nav">
          <ul>
            {SECTIONS.map((section) => (
              <li
                key={section.id}
                className={activeSection === section.id ? "active" : ""}
                onClick={() => handleNavClick(section.id)}
              >
                {t.menu[section.key]}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* CONTENIDO DERECHA */}
      <main className="main">
        {/* Selector de idioma arriba a la derecha */}
        <div className="lang-switch">
          <button
            className={lang === "es" ? "lang-btn active" : "lang-btn"}
            onClick={() => setLang("es")}
          >
            ES
          </button>
          <button
            className={lang === "en" ? "lang-btn active" : "lang-btn"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>

        {/* INICIO */}
        <section
          id="inicio"
          ref={(el) => (sectionRefs.current["inicio"] = el)}
          className="section hero"
        >
          <p className="subtitle typing" id="typing-text"></p>

          <h1 className="hero-title">
            <span className="name-first">DIEGO</span>{" "}
            <span className="name-last">VALENTINI</span>
          </h1>

          <p className="hero-description">{t.heroDescription}</p>

          <p className="hero-text hero-text-email">
            {t.contactPrefix}{" "}
            <a href={`mailto:${email}`} className="hero-link">
              {email}
            </a>
            <button
              type="button"
              className="copy-email-btn"
              onClick={handleCopyEmail}
            >
              <img src={copyIcon} alt="copiar" className="copy-icon" />
            </button>
            {copied && (
              <span className="copy-email-feedback">¡Copiado!</span>
            )}
          </p>

          <a
            href={cvdiego}
            download="cvDIEGOVALENTINI.pdf"
            className="primary-button"
          >
            {t.cvButton}
          </a>

          <div className="socials">
            <a
              href="http://linkedin.com/in/diego-valentini-3b9953306"
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle"
            >
              in
            </a>
            <a
              href="https://github.com/diegovalentini"
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle"
            >
              <img src={githubIcon} className="git-icon" alt="GitHub" />
            </a>
          </div>
        </section>
        <div className="section-divider"></div>

        {/* SOBRE MÍ */}
        <section
          id="sobre-mi"
          ref={(el) => (sectionRefs.current["sobre-mi"] = el)}
          className="section"
        >
          <h2 className="section-title">{t.sections.sobreMiTitle}</h2>
          <p className="section-text">{t.sections.sobreMiP1}</p>
          <p className="section-text2">{t.sections.sobreMiP2}</p>
        </section>
        <div className="section-divider"></div>

        {/* PORTFOLIO */}
        <section
          id="portfolio"
          ref={(el) => (sectionRefs.current["portfolio"] = el)}
          className="section"
        >
          <h2 className="section-title">{t.sections.portfolioTitle}</h2>

          <div className="portfolio-grid">
            {PROJECTS.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">
                    {project.description[lang]}
                  </p>

                <div className="project-tags">
                      {project.tags.map((tag) => {
                        const meta = TECH_META[tag] || { label: tag, className: "" };
                        return (
                          <span
                            className={`project-tag ${meta.className}`}
                            key={tag}
                          >
                            {meta.icon && (
                              <img
                                src={meta.icon}
                                alt={meta.label}
                                className="tag-icon"
                              />
                            )}
                            <span>{meta.label}</span>
                          </span>
                        );
                      })}
                </div>
                <div className="project-links">
                   {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel={project.githubRel || "noreferrer"}
                        className="project-link-circle"
                      >
                        <img src= {githubIcon} alt="Link" className="git-icon" />
                      </a>
                      
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-circle"
                      >
                       🌐
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <div className="section-divider"></div>

        {/* CERTIFICACIONES */}
        <section
          id="certificaciones"
          ref={(el) => (sectionRefs.current["certificaciones"] = el)}
          className="section certifications-section"
        >
          <h2 className="section-title">{t.sections.certificationsTitle}</h2>
          <div className="certifications-grid">
            {CERTIFICATIONS.map((certification) => (
              <article className="project-card certification-card" key={certification.id}>
                <div className="project-body">
                  <h3 className="project-title">{certification.title}</h3>
                  <p className="project-description certification-meta">
                    {certification.issuer} · {certification.date[lang]}
                  </p>
                  <p className="project-description">{certification.description[lang]}</p>
                  <div className="project-tags">
                    {certification.tags.map((tag) => (
                      <span className="project-tag certification-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-button certification-link"
                  >
                    {t.sections.certificateButton} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <div className="section-divider"></div>

        {/* SKILLS */}
        <section
          id="skills"
          ref={(el) => (sectionRefs.current["skills"] = el)}
          className="section"
        >
          <h2 className="section-title">Skills</h2>

          {/* Lenguajes de programación */}
          <div className="skills-group">
            <h3 className="skills-subtitle">{t.sections.skillsLanguages}</h3>
            <div className="skills-badges">
              <span className="skill-badge tech-js"><img src={jsIcon} className="skill-icon"/>JavaScript</span>
              <span className="skill-badge tech-html"><img src={htmlIcon} className="skill-icon"/>HTML5</span>
              <span className="skill-badge tech-css"><img src={cssIcon} className="skill-icon"/>CSS3</span>
              <span className="skill-badge tech-dart"><img src={dartIcon} className="skill-icon"/>Dart</span>
            </div>
          </div>

          {/* Frameworks y librerías */}
          <div className="skills-group">
            <h3 className="skills-subtitle">{t.sections.skillsFrameworks}</h3>
            <div className="skills-badges">
              <span className="skill-badge tech-react"><img src={reactIcon} className="skill-icon"/>React</span>
              <span className="skill-badge tech-flutter"><img src={flutterIcon} className="skill-icon"/>Flutter</span>
            </div>
          </div>

          {/* Software y herramientas */}
          <div className="skills-group">
            <h3 className="skills-subtitle">{t.sections.skillsTools}</h3>
            <div className="skills-badges">
              <span className="skill-badge tech-firebase"><img src={firebaseIcon} className="skill-icon"/>Firebase</span>
              <span className="skill-badge skill-tool"><img src={githubIcon} className="skill-icon"/>Git &amp; GitHub</span>
              <span className="skill-badge skill-tool"><img src={vscIcon} className="skill-icon"/>VS Code</span>
              <span className="skill-badge skill-tool"><img src={figmaIcon} className="skill-icon"/>Figma</span>
            </div>
          </div>

          {/* Estoy aprendiendo */}
          <div className="skills-group">
            <h3 className="skills-subtitle">{t.sections.skillsLearning}</h3>
            <ul className="skills-learning-list">
              {t.sections.skillsLearningItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
