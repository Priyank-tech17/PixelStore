import React, { useEffect, useMemo, useRef, useState } from "react";

export default function LiveBackground({ children }) {
  const containerRef = useRef(null);

  const [mouse, setMouse] = useState({
    x: 50,
    y: 50,
    offsetX: 0,
    offsetY: 0,
  });

  const particles = useMemo(() => {
    return Array.from({ length: 42 }, (_, i) => {
      const random = (n) => {
        const value = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
        return value - Math.floor(value);
      };

      const angle = random(3) * Math.PI * 2;
      const distance = 60 + random(4) * 160;

      return {
        id: i,
        x: random(1) * 100,
        y: random(2) * 100,
        size: 2 + random(5) * 3,
        opacity: 0.18 + random(6) * 0.48,
        moveX: Math.cos(angle) * distance,
        moveY: Math.sin(angle) * distance,
        duration: 6 + random(7) * 9,
        delay: -random(8) * 10,
      };
    });
  }, []);


useEffect(() => {
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    containerRef.current.style.setProperty("--mouse-x", `${x}%`);
    containerRef.current.style.setProperty("--mouse-y", `${y}%`);

    const offsetX = (x - 50) / 50;
    const offsetY = (y - 50) / 50;

    containerRef.current.style.setProperty(
      "--parallax-x",
      `${offsetX * 18}px`
    );

    containerRef.current.style.setProperty(
      "--parallax-y",
      `${offsetY * 18}px`
    );

    containerRef.current.style.setProperty(
      "--particle-x",
      `${offsetX * -10}px`
    );

    containerRef.current.style.setProperty(
      "--particle-y",
      `${offsetY * -10}px`
    );
  };

  window.addEventListener("mousemove", handleMouseMove, { passive: true });

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, []);

  return (
    <div
      ref={containerRef}
      className="live-background"
      style={{
        "--mouse-x": `${mouse.x}%`,
        "--mouse-y": `${mouse.y}%`,
        "--parallax-x": `${mouse.offsetX * 18}px`,
        "--parallax-y": `${mouse.offsetY * 18}px`,
        "--particle-x": `${mouse.offsetX * -10}px`,
        "--particle-y": `${mouse.offsetY * -10}px`,
      }}
    >
      {/* Smooth cursor-following spotlight */}
      <div className="cursor-spotlight" />

      {/* Automatic moving light blobs */}
      <div className="blob blob-one" />
      <div className="blob blob-two" />
      <div className="blob blob-three" />

      {/* Moving light streaks */}
      <div className="streak streak-one" />
      <div className="streak streak-two" />

      {/* Floating glow orb */}
      <div className="orb" />

      {/* Blue floating particles */}
      <div className="particles">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              "--move-x": `${particle.moveX}px`,
              "--move-y": `${particle.moveY}px`,
              "--duration": `${particle.duration}s`,
              "--delay": `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Your normal content goes here */}
      <div className="content">{children}</div>

      <style>{`
        .live-background {
          position: relative;
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(circle at 50% 0%, #0a0e16 0%, #070a10 45%, #05080d 100%);
        }

        .content {
          position: relative;
          z-index: 10;
          min-height: 100vh;
        }

        .cursor-spotlight {
          position: absolute;
          z-index: 1;
          width: 48vmax;
          height: 48vmax;
          left: var(--mouse-x);
          top: var(--mouse-y);
          pointer-events: none;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          opacity: 0.72;
          filter: blur(30px);
          background: radial-gradient(
            circle,
            rgba(38, 110, 210, 0.19) 0%,
            rgba(20, 75, 165, 0.1) 30%,
            transparent 68%
          );
          transition:
            left 0.55s cubic-bezier(0.16, 1, 0.3, 1),
            top 0.55s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .blob {
          position: absolute;
          z-index: 0;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(90px);
          will-change: transform;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .blob-one {
          width: 75vmax;
          height: 75vmax;
          left: -28vmax;
          top: -30vmax;
          opacity: 0.38;
          background: radial-gradient(
            circle,
            rgba(17, 57, 120, 0.65) 0%,
            rgba(8, 26, 67, 0.28) 44%,
            transparent 70%
          );
          animation: moveBlobOne 8s ease-in-out infinite alternate;
        }

        .blob-two {
          width: 78vmax;
          height: 78vmax;
          right: -30vmax;
          bottom: -35vmax;
          opacity: 0.34;
          background: radial-gradient(
            circle,
            rgba(15, 62, 132, 0.58) 0%,
            rgba(7, 29, 75, 0.25) 45%,
            transparent 70%
          );
          animation: moveBlobTwo 11s ease-in-out infinite alternate;
        }

        .blob-three {
          width: 52vmax;
          height: 52vmax;
          left: 25%;
          top: 25%;
          opacity: 0.2;
          background: radial-gradient(
            circle,
            rgba(35, 88, 150, 0.38) 0%,
            transparent 67%
          );
          animation: moveBlobThree 14s ease-in-out infinite alternate;
        }

        .streak {
          position: absolute;
          z-index: 2;
          height: 2px;
          border-radius: 999px;
          pointer-events: none;
          filter: blur(2px);
        }

        .streak-one {
          width: 45vw;
          left: -45vw;
          top: 20%;
          opacity: 0.4;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(105, 168, 255, 0.75),
            transparent
          );
          animation: streakOne 6s linear infinite;
        }

        .streak-two {
          width: 38vw;
          right: -38vw;
          top: 68%;
          opacity: 0.3;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(72, 134, 224, 0.65),
            transparent
          );
          animation: streakTwo 8s linear infinite;
        }

        .orb {
          position: absolute;
          z-index: 2;
          width: 105px;
          height: 105px;
          top: 16%;
          left: 68%;
          pointer-events: none;
          border-radius: 50%;
          opacity: 0.38;
          filter: blur(30px);
          background: radial-gradient(
            circle,
            rgba(98, 170, 255, 0.56) 0%,
            rgba(34, 88, 166, 0.25) 40%,
            transparent 72%
          );
          animation: moveOrb 9s ease-in-out infinite alternate;
        }

        .particles {
          position: absolute;
          z-index: 3;
          inset: 0;
          pointer-events: none;
          transform: translate(var(--particle-x), var(--particle-y));
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .particle {
          position: absolute;
          display: block;
          border-radius: 50%;
          background: #6eaaf0;
          box-shadow: 0 0 10px rgba(90, 156, 240, 0.7);
          animation: floatParticle var(--duration) ease-in-out var(--delay) infinite alternate;
        }

        @keyframes moveBlobOne {
          from {
            transform: translate3d(
              calc(var(--parallax-x) * 0.25),
              calc(var(--parallax-y) * 0.25),
              0
            ) scale(1) rotate(0deg);
          }
          to {
            transform: translate3d(
              calc(22vw + var(--parallax-x)),
              calc(18vh + var(--parallax-y)),
              0
            ) scale(1.15) rotate(25deg);
          }
        }

        @keyframes moveBlobTwo {
          from {
            transform: translate3d(
              calc(var(--parallax-x) * -0.2),
              calc(var(--parallax-y) * -0.2),
              0
            ) scale(1);
          }
          to {
            transform: translate3d(
              calc(-25vw + var(--parallax-x) * -1),
              calc(-20vh + var(--parallax-y) * -1),
              0
            ) scale(1.18);
          }
        }

        @keyframes moveBlobThree {
          from {
            transform: translate3d(-8vw, -5vh, 0) scale(0.85);
          }
          to {
            transform: translate3d(15vw, 15vh, 0) scale(1.18);
          }
        }

        @keyframes streakOne {
          from { transform: translateX(0) rotate(-8deg); }
          to { transform: translateX(150vw) rotate(-8deg); }
        }

        @keyframes streakTwo {
          from { transform: translateX(0) rotate(12deg); }
          to { transform: translateX(-150vw) rotate(12deg); }
        }

        @keyframes moveOrb {
          from { transform: translate3d(0, 0, 0) scale(0.8); }
          to { transform: translate3d(-42vw, 44vh, 0) scale(1.3); }
        }

        @keyframes floatParticle {
          from {
            transform: translate3d(0, 0, 0) scale(0.7);
          }
          to {
            transform: translate3d(var(--move-x), var(--move-y), 0) scale(1.2);
          }
        }

        @media (hover: none), (pointer: coarse) {
          .cursor-spotlight {
            display: none;
          }

          .particles {
            transform: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .blob,
          .streak,
          .orb,
          .particle {
            animation: none;
          }

          .cursor-spotlight,
          .particles {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
