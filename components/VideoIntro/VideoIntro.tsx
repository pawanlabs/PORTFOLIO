"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import styles from "./VideoIntro.module.css";

const CinematicLayer = dynamic(() => import("@/components/CinematicLayer/CinematicLayer"), { ssr: false });

export default function VideoIntro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [showHint, setShowHint] = useState(true);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  useEffect(() => {
    const run = async () => {
      const { gsap } = await import("gsap");
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(heroRef.current, { opacity: 0 }, { opacity: 1, duration: 1.0, ease: "power2.out" });
      tl.fromTo(
        "[data-anim]",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, stagger: 0.1, ease: "expo.out" },
        "-=0.5"
      );
    };
    run();

    // --- AUTO AUDIO UNLOCK ---
    // Browsers block autoplay with audio. We try to play with audio
    // after first user interaction (click/scroll/keydown anywhere on page).
    const tryUnlockAudio = () => {
      const v = videoRef.current;
      if (!v || audioUnlocked) return;
      v.muted = false;
      v.play()
        .then(() => {
          setMuted(false);
          setAudioUnlocked(true);
          setShowHint(false);
        })
        .catch(() => {
          // If browser still blocks, keep muted
          v.muted = true;
        });
    };

    const events = ["click", "touchstart", "keydown", "scroll"];
    events.forEach((e) => window.addEventListener(e, tryUnlockAudio, { once: true }));

    const timer = setTimeout(() => setShowHint(false), 4500);
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, tryUnlockAudio));
    };
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) {
      setShowHint(false);
      setAudioUnlocked(true);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  const scrollToNext = () => {
    (document.querySelector("#about") as HTMLElement)?.scrollIntoView({ behavior: "smooth" });
  };

  const skills = ["React.js", "Next.js", "Node.js", "Python", "Three.js", "AI / ML"];

  return (
    <section className={styles.hero} ref={heroRef}>

      {/* Ambient blurred bg */}
      <div className={styles.bgVideoWrap}>
        <video ref={bgVideoRef} className={styles.bgVideo} src="/video.mp4" autoPlay loop muted playsInline />
      </div>

      {/* Gradients */}
      <div className={styles.gradientLeft} />
      <div className={styles.gradientRight} />
      <div className={styles.gradientBottom} />
      <div className={styles.gradientTop} />
      <div className={styles.vignette} />

      {/* Main foreground video */}
      <div className={styles.videoWrap}>
        <video
          ref={videoRef}
          className={styles.mainVideo}
          src="/video.mp4"
          autoPlay loop muted playsInline
        />
        <div className={styles.videoGlow} />
      </div>

      {/* Three.js particles */}
      <CinematicLayer />

      {/* LEFT CONTENT */}
      <div className={styles.leftContent}>
        <div data-anim className={styles.badge}>
          <span className={styles.badgeDot} />
          Open to Work
        </div>

        <div className={styles.nameBlock}>
          <h1 data-anim className={styles.nameFirst}>PAWAN</h1>
          <h1 data-anim className={styles.nameLast}>KUMAR</h1>
        </div>

        <p data-anim className={styles.role}>
          Software Developer &nbsp;·&nbsp; Full Stack Developer
        </p>

        <p data-anim className={styles.bio}>
          Hello, I'm <strong>Pawan</strong> — a Software Developer passionate about
          building modern web experiences, scalable applications, and impactful
          digital products.
        </p>

        <div data-anim className={styles.chips}>
          {skills.map(s => (
            <span key={s} className={styles.chip}>{s}</span>
          ))}
        </div>

        <div data-anim className={styles.ctas}>
          <a href="#projects" className={styles.ctaPrimary} data-magnetic>
            View Projects
          </a>
          <a href="https://github.com/pawanlabs" target="_blank" rel="noopener noreferrer" className={styles.ctaGhost} data-magnetic>
            GitHub →
          </a>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={togglePlay} aria-label="Toggle play">
          {playing ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
              <rect x="6" y="4" width="4" height="16" rx="1"/>
              <rect x="14" y="4" width="4" height="16" rx="1"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </button>
        <button className={styles.controlBtn} onClick={toggleMute} aria-label="Toggle mute">
          {muted ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
              <path d="M16.5 12A4.5 4.5 0 0014 7.97V10.18L16.45 12.63C16.48 12.43 16.5 12.22 16.5 12ZM19 12C19 12.94 18.8 13.82 18.46 14.64L19.97 16.15C20.63 14.91 21 13.5 21 12C21 7.72 18.01 4.14 14 3.23V5.29C16.89 6.15 19 8.83 19 12ZM4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.45 14 18.7V20.77C15.38 20.45 16.63 19.82 17.68 18.96L19.73 21L21 19.73L12 10.73L4.27 3ZM12 4L9.91 6.09L12 8.18V4Z"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          )}
        </button>
      </div>

      {/* Sound hint */}
      {showHint && !audioUnlocked && (
        <div className={styles.soundHint}>
          <span className={styles.hintPulse} />
          Tap anywhere for sound
        </div>
      )}

      {/* Scroll indicator */}
      <button className={styles.scrollIndicator} onClick={scrollToNext}>
        <span className={styles.scrollLabel}>Scroll</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollPulse} />
        </div>
      </button>

    </section>
  );
}
