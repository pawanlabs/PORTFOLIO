"use client";

import { useEffect, useRef } from "react";
import VideoIntro from "@/components/VideoIntro/VideoIntro";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + "px";
      cursor.style.top = mouseY + "px";
    };

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + "px";
      follower.style.top = followerY + "px";
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    animate();

    // Magnetic on interactive elements
    const handleEnter = () => {
      cursor.style.width = "18px";
      cursor.style.height = "18px";
      follower.style.width = "60px";
      follower.style.height = "60px";
      follower.style.borderColor = "rgba(232,98,26,0.9)";
    };
    const handleLeave = () => {
      cursor.style.width = "10px";
      cursor.style.height = "10px";
      follower.style.width = "36px";
      follower.style.height = "36px";
      follower.style.borderColor = "rgba(232,98,26,0.5)";
    };

    const interactables = document.querySelectorAll("button, a, [data-magnetic]");
    interactables.forEach(el => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
      <main>
        <VideoIntro />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
