"use client";

import { useEffect, useRef } from "react";
import styles from "./Projects.module.css";

const projects = [
  {
    num: "01",
    name: "Thunder AI Bot",
    tagline: "Intelligent Telegram Automation",
    desc: "AI-powered Telegram bot with voice support, image generation, intelligent chat capabilities, user management, broadcasting system, and automation features.",
    tags: ["Python", "AI", "Telegram API", "Automation"],
    accent: "#e8621a",
  },
  {
    num: "02",
    name: "Valentine Confession",
    tagline: "Interactive Animated Experience",
    desc: "Interactive animated confession website featuring modern UI, custom animations, responsive design, and engaging user experiences built for emotional resonance.",
    tags: ["React", "GSAP", "CSS Animations", "UI/UX"],
    accent: "#c2507e",
  },
  {
    num: "03",
    name: "AI Portfolio Generator",
    tagline: "Automated Creative Production",
    desc: "Automated portfolio creation workflow using AI-generated avatars, cinematic videos, and modern frontend technologies. A full AI-to-code production pipeline.",
    tags: ["Next.js", "Three.js", "AI", "GSAP"],
    accent: "#3a7bd5",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const run = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!ref.current) return;
      const cards = ref.current.querySelectorAll("[data-project]");
      cards.forEach((card, i) => {
        gsap.fromTo(card,
          { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1.0, ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 82%", once: true }
          }
        );
      });
    };
    run();
  }, []);

  return (
    <section id="projects" className={styles.projects} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap}>
          <span className={styles.label}>Featured Projects</span>
          <div className={styles.line} />
        </div>

        <h2 className={styles.heading}>
          Work that speaks<br /><em>for itself.</em>
        </h2>

        <div className={styles.list}>
          {projects.map((p) => (
            <div key={p.num} className={styles.card} data-project data-magnetic
              style={{ "--accent": p.accent } as React.CSSProperties}>
              <div className={styles.cardNum}>{p.num}</div>
              <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.projectName}>{p.name}</h3>
                  <span className={styles.projectTagline}>{p.tagline}</span>
                </div>
                <p className={styles.projectDesc}>{p.desc}</p>
                <div className={styles.tags}>
                  {p.tags.map(t => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.cardArrow}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10"/>
                </svg>
              </div>
              <div className={styles.accentLine} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
