"use client";

import { useEffect, useRef } from "react";
import styles from "./About.module.css";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const run = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!ref.current) return;
      const els = ref.current.querySelectorAll("[data-reveal]");
      els.forEach((el) => {
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1.1, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true }
          }
        );
      });
    };
    run();
  }, []);

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap} data-reveal>
          <span className={styles.label}>About</span>
          <div className={styles.line} />
        </div>

        <div className={styles.grid}>
          <div className={styles.left}>
            <h2 data-reveal className={styles.heading}>
              Crafting digital<br /><em>experiences</em><br />that matter.
            </h2>
          </div>
          <div className={styles.right}>
            <p data-reveal className={styles.bio}>
              I am a passionate developer focused on creating modern web experiences,
              scalable applications, AI-powered products, and visually immersive interfaces.
            </p>
            <p data-reveal className={styles.bio}>
              I enjoy building innovative software solutions that combine design,
              performance, and real-world impact — turning complex ideas into
              elegant, functional products.
            </p>
            <div data-reveal className={styles.statRow}>
              <div className={styles.stat}>
                <span className={styles.statNum}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>20+</span>
                <span className={styles.statLabel}>Projects Built</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>∞</span>
                <span className={styles.statLabel}>Ideas Brewing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
