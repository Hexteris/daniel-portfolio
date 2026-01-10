"use client";

import { useState, useEffect, useRef } from "react";

// Simple SVG icon components
const MenuIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="4" y1="6" x2="20" y2="6"></line>
    <line x1="4" y1="12" x2="20" y2="12"></line>
    <line x1="4" y1="18" x2="20" y2="18"></line>
  </svg>
);

const XIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const MailIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

const DownloadIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const ExternalLinkIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  link?: string;
}

interface Experience {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

const projects: Project[] = [
  {
    title: "Trackget",
    description: "Budgeting web application with Flask backend and SQLite database, deployed on PythonAnywhere. Focus on backend logic, RESTful APIs, and efficient data handling.",
    technologies: ["Flask", "Python", "SQLite", "PythonAnywhere"],
    github: "#",
    link: "#",
  },
  {
    title: "Stockie",
    description: "Stock analysis web application built as a group project using Python and Streamlit. Contributed daily returns calculations, data validation, and debugging of chart visualizations.",
    technologies: ["Python", "Streamlit", "Pandas", "NumPy"],
    github: "#",
  },
];

const experiences: Experience[] = [
  {
    title: "Freight Forwarding Intern",
    company: "QuickFlo",
    period: "2023",
    responsibilities: [
      "Managed inventory tracking systems and logistics data",
      "Automated Excel-based workflows to improve operational efficiency",
      "Maintained documentation and process records",
    ],
  },
  {
    title: "Production Technician",
    company: "Lincstech Circuit Singapore",
    period: "2022",
    responsibilities: [
      "Ensured strict process adherence and quality control standards",
      "Performed quality checks on electronic components",
      "Collaborated with team members on production workflows",
    ],
  },
];

const skillCategories = [
  {
    category: "Languages",
    skills: ["Python", "SQL", "Java (learning)"],
  },
  {
    category: "Backend",
    skills: ["Flask", "APIs", "Relational Databases"],
  },
  {
    category: "Data",
    skills: ["Pandas", "NumPy", "ETL Concepts"],
  },
  {
    category: "Tools",
    skills: ["Git", "Linux Basics"],
  },
];

// Simple scroll animation hook
function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible] as const;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutRef, aboutVisible] = useScrollAnimation();
  const [projectsRef, projectsVisible] = useScrollAnimation();
  const [skillsRef, skillsVisible] = useScrollAnimation();
  const [experienceRef, experienceVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm border-b border-neutral-200 dark:border-neutral-800 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#" className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
              Daniel Tay
            </a>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors">
                About
              </a>
              <a href="#projects" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors">
                Projects
              </a>
              <a href="#skills" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors">
                Skills
              </a>
              <a href="#experience" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors">
                Experience
              </a>
              <a href="#contact" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors">
                Contact
              </a>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-neutral-600 dark:text-neutral-400"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-neutral-200 dark:border-neutral-800">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
              >
                About
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
              >
                Projects
              </a>
              <a
                href="#skills"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
              >
                Skills
              </a>
              <a
                href="#experience"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
              >
                Experience
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
              >
                Contact
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center animate-on-scroll">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-neutral-900 dark:text-neutral-50">
            Daniel Tay
          </h1>
          <h2 className="text-xl sm:text-2xl mb-6 text-neutral-700 dark:text-neutral-300 font-medium">
            Applied Computing (FinTech) Undergraduate
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Interested in backend systems, data engineering, and financial systems.
            Seeking software engineering and data engineering internships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3 bg-neutral-900 dark:bg-neutral-50 text-white dark:text-neutral-900 rounded-md hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors font-medium"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-neutral-900 dark:border-neutral-50 text-neutral-900 dark:text-neutral-50 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors font-medium"
            >
              <DownloadIcon size={18} className="mr-2" />
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div ref={aboutRef} className={aboutVisible ? "animate-on-scroll" : "opacity-0"}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-neutral-900 dark:text-neutral-50">About Me</h2>
          <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              I am currently studying <strong className="text-neutral-900 dark:text-neutral-50">BSc (Hons) Applied Computing (FinTech)</strong> at SIT (Singapore Institute of Technology).
              With a background in logistics and operations management, I have developed strong analytical and problem-solving skills
              that I apply to software development and data engineering.
            </p>
            <p>
              My primary interests lie in <strong className="text-neutral-900 dark:text-neutral-50">backend systems</strong>, 
              {" "}<strong className="text-neutral-900 dark:text-neutral-50">data pipelines</strong>, and{" "}
              <strong className="text-neutral-900 dark:text-neutral-50">infrastructure reliability</strong>. I enjoy building
              robust systems that handle data efficiently and reliably, with a particular focus on financial technology applications.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto bg-neutral-50 dark:bg-neutral-900">
        <div ref={projectsRef} className={projectsVisible ? "animate-on-scroll" : "opacity-0"}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-neutral-900 dark:text-neutral-50">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-neutral-50">{project.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-sm rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors text-sm font-medium"
                    >
                      <GithubIcon size={16} className="mr-2" />
                      GitHub
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors text-sm font-medium"
                    >
                      <ExternalLinkIcon size={16} className="mr-2" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div ref={skillsRef} className={skillsVisible ? "animate-on-scroll" : "opacity-0"}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-neutral-900 dark:text-neutral-50">Skills</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category) => (
              <div key={category.category}>
                <h3 className="text-lg font-semibold mb-4 text-neutral-900 dark:text-neutral-50">{category.category}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-neutral-600 dark:text-neutral-400">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto bg-neutral-50 dark:bg-neutral-900">
        <div ref={experienceRef} className={experienceVisible ? "animate-on-scroll" : "opacity-0"}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-neutral-900 dark:text-neutral-50">Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">{exp.title}</h3>
                  <p className="text-neutral-700 dark:text-neutral-300 font-medium">{exp.company}</p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-1">{exp.period}</p>
                </div>
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="text-neutral-600 dark:text-neutral-400 flex items-start">
                      <span className="mr-2 text-neutral-400">•</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div ref={contactRef} className={`text-center ${contactVisible ? "animate-on-scroll" : "opacity-0"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-neutral-900 dark:text-neutral-50">Contact</h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
            Interested in connecting? Feel free to reach out via email or connect on LinkedIn.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center px-6 py-3 border-2 border-neutral-900 dark:border-neutral-50 text-neutral-900 dark:text-neutral-50 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors font-medium"
            >
              <MailIcon size={18} className="mr-2" />
              Email
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border-2 border-neutral-900 dark:border-neutral-50 text-neutral-900 dark:text-neutral-50 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors font-medium"
            >
              <GithubIcon size={18} className="mr-2" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border-2 border-neutral-900 dark:border-neutral-50 text-neutral-900 dark:text-neutral-50 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors font-medium"
            >
              <LinkedinIcon size={18} className="mr-2" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-neutral-600 dark:text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Daniel Tay. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
