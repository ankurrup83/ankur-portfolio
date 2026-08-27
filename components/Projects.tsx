"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/data";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section" ref={ref}>
      <motion.div
        className="section-container"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          <span className="section-number">04.</span>
          Featured Projects
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(0, 255, 255, 0.2)"
              }}
            >
              <div className="project-header">
                <div className="project-icon">
                  <svg viewBox="0 0 24 24" width="40" height="40">
                    <path
                      fill="currentColor"
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                    />
                  </svg>
                </div>
                <div className="project-links">
                  {project.playStore && (
                    <a
                      href={project.link}
                      className="project-link"
                      aria-label="View on Play Store"
                    >
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <path
                          fill="currentColor"
                          d="M3 20.5v-17c0-.59.34-1.11.84-1.35l9.87 9.87-9.87 9.83c-.5-.24-.84-.76-.84-1.35zm13.81-4.29L5.88 4.15l8.97 5.17 1.96-1.11zM3.89 3.08l12.09 6.97-2.56 1.47L3.89 3.08zm17.41 8.89L18.66 13l2.64 1.52c.35.2.35.71 0 .91L18.66 17l2.64 1.03-2.64 1.52-3.64-2.1 3.64-2.1 2.64-1.03-.01-3.35z"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
