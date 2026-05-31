"use client";

import { useEffect, useRef } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const run = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!ref.current) return;
      const els = ref.current.querySelectorAll("[data-reveal]");
      gsap.fromTo(els,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.0, stagger: 0.1, ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%", once: true }
        }
      );
    };
    run();
  }, []);

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={styles.inner}>
        <div data-reveal className={styles.tagline}>
          <span className={styles.dot} />
          Available for opportunities
        </div>

        <h2 data-reveal className={styles.heading}>
          Let's build<br />something
          <span className={styles.headingAccent}> extraordinary.</span>
        </h2>

        <p data-reveal className={styles.sub}>
          Available for freelance projects, collaborations, internships, and full-time opportunities.
        </p>

        <div data-reveal className={styles.links}>
          <a
            href="https://github.com/pawanlabs"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkBtn}
            data-magnetic
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
            </svg>
            GitHub
          </a>

          <a
            href="https://t.me/Toxicadminn"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkBtn}
            data-magnetic
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
            </svg>
            Telegram
          </a>

          <a
            href="mailto:pawank63599@email.com"
            className={`${styles.linkBtn} ${styles.primary}`}
            data-magnetic
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Send Email
          </a>
        </div>

        <div data-reveal className={styles.footer}>
          <span>© 2024 Pawan Kumar</span>
          <span className={styles.footerDot}>·</span>
          <span>Crafted with precision & passion</span>
        </div>
      </div>

      {/* Ambient glow */}
      <div className={styles.glow} />
    </section>
  );
}
