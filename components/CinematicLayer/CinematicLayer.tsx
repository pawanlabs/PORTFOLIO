"use client";

import { useEffect, useRef } from "react";
import styles from "./CinematicLayer.module.css";

export default function CinematicLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let animId: number;

    const init = async () => {
      const THREE = await import("three");
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Renderer
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);

      // Scene & Camera
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 4;

      // Particles
      const COUNT = 280;
      const positions = new Float32Array(COUNT * 3);
      const sizes = new Float32Array(COUNT);
      const colors = new Float32Array(COUNT * 3);
      const velocities: number[] = [];
      const offsets: number[] = [];

      const colA = new THREE.Color(0xe8621a);
      const colB = new THREE.Color(0xf5e8d0);
      const colC = new THREE.Color(0x3a7bd5);

      for (let i = 0; i < COUNT; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
        sizes[i] = Math.random() * 18 + 4;
        offsets.push(Math.random() * Math.PI * 2);
        velocities.push(0.0003 + Math.random() * 0.0004);

        const t = Math.random();
        let col: InstanceType<typeof THREE.Color>;
        if (t < 0.55) col = colA.clone().lerp(colB, Math.random() * 0.5);
        else if (t < 0.8) col = colB.clone();
        else col = colC.clone().lerp(colB, Math.random() * 0.3);

        colors[i * 3]     = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      // Soft bokeh texture
      const c2d = document.createElement("canvas");
      c2d.width = 64; c2d.height = 64;
      const ctx = c2d.getContext("2d")!;
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.3, "rgba(255,255,255,0.5)");
      g.addColorStop(0.7, "rgba(255,255,255,0.08)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c2d);

      const mat = new THREE.PointsMaterial({
        size: 0.12,
        sizeAttenuation: true,
        vertexColors: true,
        map: tex,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particles = new THREE.Points(geo, mat);
      scene.add(particles);

      // Mouse parallax
      let mouseX = 0, mouseY = 0;
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("mousemove", onMouse);

      // Resize
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      // Animate
      let t = 0;
      const posArr = geo.attributes.position.array as Float32Array;
      const origY = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) origY[i] = posArr[i * 3 + 1];

      const loop = () => {
        t += 0.006;
        for (let i = 0; i < COUNT; i++) {
          posArr[i * 3 + 1] = origY[i] + Math.sin(t * velocities[i] * 1000 + offsets[i]) * 0.25;
          posArr[i * 3]     += Math.cos(t * velocities[i] * 500 + offsets[i]) * 0.0008;
          if (posArr[i * 3] > 6) posArr[i * 3] = -6;
          if (posArr[i * 3] < -6) posArr[i * 3] = 6;
        }
        geo.attributes.position.needsUpdate = true;

        camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 0.2 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
        animId = requestAnimationFrame(loop);
      };
      loop();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        geo.dispose();
        mat.dispose();
        tex.dispose();
        renderer.dispose();
      };
    };

    let cleanup: (() => void) | undefined;
    init().then(c => { cleanup = c; });
    return () => { cleanup?.(); };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}
