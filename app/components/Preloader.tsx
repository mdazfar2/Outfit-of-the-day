"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      const exitTimer = setTimeout(() => {
        setShouldRender(false);
      }, 700);
      return () => clearTimeout(exitTimer);
    }
  }, [loading]);

  if (!shouldRender) return null;

  return (
    <div
      aria-hidden={!loading}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07080C] transition-all duration-700 ease-out select-none ${
        loading
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none scale-[1.03]"
      }`}
    >
      {/* Scoped CSS from Uiverse.io by andrew-manzyk */}
      <style>{`
        .uiverse-container {
          --color-one: #ffb18e;
          --color-two: #d52d6f;
          --color-three: #ff829080;
          --color-four: #b51e5980;
          --color-five: #ff8a7540;
          --time-animation: 3.2s;
          --size: 1.35;
          position: relative;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          transform: scale(var(--size));
          isolation: isolate;
          box-shadow:
            0 0 25px 0 var(--color-three),
            0 20px 50px 0 var(--color-four);
          animation: uiverse-colorize 8s linear infinite;
        }

        .uiverse-container::after {
          content: "";
          position: absolute;
          inset: -9px;
          border: 1px solid #ffb18e55;
          border-left-color: #ff8a75;
          border-right-color: #d52d6f88;
          border-radius: 50%;
          box-shadow: 0 0 14px #f34d7850;
          animation: uiverse-orbit 5s linear infinite;
          pointer-events: none;
        }

        .uiverse-container::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          border-top: solid 1px var(--color-one);
          border-bottom: solid 1px var(--color-two);
          background: linear-gradient(180deg, var(--color-five), var(--color-four));
          box-shadow:
            inset 0 10px 10px 0 var(--color-three),
            inset 0 -10px 10px 0 var(--color-four);
          animation: uiverse-liquid 7s linear infinite;
          pointer-events: none;
          z-index: 2;
        }

        .uiverse-container .uiverse-box {
          position: absolute;
          top: 0;
          left: 0;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          background: linear-gradient(
            180deg,
            var(--color-one) 30%,
            var(--color-two) 70%
          );
          background-size: 100% 220%;
          animation: uiverse-liquid 4s linear infinite;
          -webkit-mask: url(#clipping);
          mask: url(#clipping);
        }

        .uiverse-particle {
          position: absolute;
          z-index: 1;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #fff2d6;
          box-shadow: 0 0 9px 2px #fff0cfaa;
          animation: uiverse-particle-drift 2.8s ease-in-out infinite;
        }

        .uiverse-particle:nth-of-type(1) {
          top: 28%;
          left: 28%;
          animation-delay: -0.5s;
        }

        .uiverse-particle:nth-of-type(2) {
          top: 55%;
          left: 66%;
          width: 3px;
          height: 3px;
          animation-delay: -1.7s;
          animation-duration: 2.2s;
        }

        .uiverse-particle:nth-of-type(3) {
          top: 68%;
          left: 39%;
          width: 4px;
          height: 4px;
          animation-delay: -2.3s;
          animation-duration: 3.4s;
        }

        .uiverse-particle:nth-of-type(4) {
          top: 37%;
          left: 56%;
          width: 2px;
          height: 2px;
          animation-delay: -1.1s;
          animation-duration: 2.5s;
        }

        .uiverse-container svg {
          position: absolute;
          width: 0;
          height: 0;
          pointer-events: none;
        }

        .uiverse-container svg #clipping {
          filter: contrast(15);
          animation: uiverse-roundness calc(var(--time-animation) / 2) linear infinite;
        }

        .uiverse-container svg #clipping polygon {
          filter: blur(7px);
        }

        .uiverse-container svg #clipping polygon:nth-child(1) {
          transform-origin: 75% 25%;
          transform: rotate(90deg);
        }

        .uiverse-container svg #clipping polygon:nth-child(2) {
          transform-origin: 50% 50%;
          animation: uiverse-rotation var(--time-animation) linear infinite reverse;
        }

        .uiverse-container svg #clipping polygon:nth-child(3) {
          transform-origin: 50% 60%;
          animation: uiverse-rotation var(--time-animation) linear infinite;
          animation-delay: calc(var(--time-animation) / -3);
        }

        .uiverse-container svg #clipping polygon:nth-child(4) {
          transform-origin: 40% 40%;
          animation: uiverse-rotation var(--time-animation) linear infinite reverse;
        }

        .uiverse-container svg #clipping polygon:nth-child(5) {
          transform-origin: 40% 40%;
          animation: uiverse-rotation var(--time-animation) linear infinite reverse;
          animation-delay: calc(var(--time-animation) / -2);
        }

        .uiverse-container svg #clipping polygon:nth-child(6) {
          transform-origin: 60% 40%;
          animation: uiverse-rotation var(--time-animation) linear infinite;
        }

        .uiverse-container svg #clipping polygon:nth-child(7) {
          transform-origin: 60% 40%;
          animation: uiverse-rotation var(--time-animation) linear infinite;
          animation-delay: calc(var(--time-animation) / -1.5);
        }

        @keyframes uiverse-rotation {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes uiverse-orbit {
          to { transform: rotate(360deg); }
        }

        @keyframes uiverse-liquid {
          0% { background-position: 50% 0%; }
          100% { background-position: 50% 220%; }
        }

        @keyframes uiverse-particle-drift {
          0%, 100% { opacity: 0.35; transform: translate3d(-2px, 5px, 0) scale(0.7); }
          50% { opacity: 1; transform: translate3d(4px, -7px, 0) scale(1.25); }
        }

        @keyframes uiverse-roundness {
          0% {
            filter: contrast(15);
          }
          20% {
            filter: contrast(3);
          }
          40% {
            filter: contrast(3);
          }
          60% {
            filter: contrast(15);
          }
          100% {
            filter: contrast(15);
          }
        }

        @keyframes uiverse-colorize {
          to { filter: hue-rotate(360deg); }
        }
      `}</style>

      {/* Main Content */}
      <div className="relative flex flex-col items-center">
        {/* Lava Orb */}
        <div className="mb-12 flex items-center justify-center">
          <div className="uiverse-container">
            <svg viewBox="0 0 100 100">
              <defs>
                <mask id="clipping">
                  <polygon points="0,0 100,0 100,100 0,100" fill="black" />
                  <polygon points="25,25 75,25 50,75" fill="white" />
                  <polygon points="50,25 75,75 25,75" fill="white" />
                  <polygon points="35,35 65,35 50,65" fill="white" />
                  <polygon points="35,35 65,35 50,65" fill="white" />
                  <polygon points="35,35 65,35 50,65" fill="white" />
                  <polygon points="35,35 65,35 50,65" fill="white" />
                </mask>
              </defs>
            </svg>
            <div className="uiverse-box">
              <span className="uiverse-particle" />
              <span className="uiverse-particle" />
              <span className="uiverse-particle" />
              <span className="uiverse-particle" />
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="font-serif text-2xl sm:text-3xl tracking-[0.35em] font-light text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          OOTD
        </h1>

        {/* Editorial Subtitle */}
        <p className="mt-3 text-[10px] tracking-[0.28em] uppercase font-light text-white/50">
          Your Style, Written In The Stars
        </p>

        <p className="mt-8 flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-rose-100/70" role="status" aria-live="polite" aria-label="Loading...">
          <span>Loading</span>
          <span className="loading-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
        <style>{`
          .loading-dots {
            display: inline-flex;
            width: 1.7em;
            height: 1em;
            color: #ff9a9f;
            letter-spacing: 0;
          }

          .loading-dots span {
            display: inline-block;
            opacity: 0;
          }

          .loading-dots span:first-child {
            opacity: 1;
          }

          .loading-dots span:nth-child(2) {
            animation: loading-dot-two 1.2s linear infinite;
          }

          .loading-dots span:nth-child(3) {
            animation: loading-dot-three 1.2s linear infinite;
          }

          @keyframes loading-dot-two {
            0%, 24%, 75%, 100% { opacity: 0; transform: translateY(2px) scale(0.7); }
            30%, 74% { opacity: 1; transform: translateY(0) scale(1); }
          }

          @keyframes loading-dot-three {
            0%, 49%, 75%, 100% { opacity: 0; transform: translateY(2px) scale(0.7); }
            55%, 74% { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
      </div>
    </div>
  );
}