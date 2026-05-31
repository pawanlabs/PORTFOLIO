"use client";

import { useEffect, useRef } from "react";
import styles from "./Skills.module.css";

const skills = [
  { name: "React.js", icon: "⚛", level: 95 },
  { name: "Next.js", icon: "▲", level: 90 },
  { name: "JavaScript", icon: "JS", level: 93 },
  { name: "TypeScript", icon: "TS", level: 85 },
  { name: "Node.js", icon: "⬡", level: 88 },
  { name: "Python", icon: "🐍", level: 80 },
  { name: "MongoDB", icon: "🍃", level: 78 },
  { name: "Three.js", icon: "◈", level: 82 },
  { name: "GSAP", icon: "✦", level: 87 },
  { name: "AI Integrations", icon: "◉", level: 91 },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const run = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!ref.current) return;
      const cards = ref.current.querySelectorAll("[data-card]");
      gsap.fromTo(cards,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%", once: true }
        }
      );

      // Animate bars
      const bars = ref.current.querySelectorAll("[data-bar]") as NodeListOf<HTMLElement>;
      bars.forEach((bar) => {
        const target = bar.dataset.bar || "0";
        gsap.fromTo(bar,
          { width: "0%" },
          {
            width: target + "%",
            duration: 1.2, ease: "expo.out",
            scrollTrigger: { trigger: bar, start: "top 85%", once: true }
          }
        );
      });
    };
    run();
  }, []);

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap}>
          <div className={styles.line} />
          <span className={styles.label}>Skills</span>
          <div className={styles.line} />
        </div>

        <h2 className={styles.heading}>
          Technologies I<br /><em>wield with precision.</em>
        </h2>

        <div className={styles.grid}>
          {skills.map((sk) => (
            <div key={sk.name} className={styles.card} data-card data-magnetic>
              <div className={styles.cardTop}>
                <span className={styles.icon}>{sk.icon}</span>
                <span className={styles.skillName}>{sk.name}</span>
                <span className={styles.level}>{sk.level}%</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} data-bar={sk.level} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
