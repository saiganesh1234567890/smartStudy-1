"use client";

import { useEffect, useRef } from "react";

/** The SmartStudy owl, perched. Its eyes follow the cursor and it blinks now and then. */
export function OwlHero() {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const pupils = svg.querySelectorAll<SVGElement>(".oh-pupil");
    const head = svg.querySelector<SVGElement>(".oh-head");
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = svg.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height * 0.45);
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / 380);
        const x = (dx / dist) * 5.5 * reach;
        const y = (dy / dist) * 4 * reach;
        pupils.forEach((pupil) => (pupil.style.transform = `translate(${x}px, ${y}px)`));
        if (head) head.style.transform = `rotate(${(dx / window.innerWidth) * 7}deg)`;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={ref} className="owl-hero" viewBox="0 0 240 250" role="img" aria-label="SmartStudy owl mascot">
      <defs>
        <linearGradient id="oh-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b92ff" />
          <stop offset="1" stopColor="#1238a8" />
        </linearGradient>
        <linearGradient id="oh-wing" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2a7bf0" />
          <stop offset="1" stopColor="#0c2b78" />
        </linearGradient>
        <radialGradient id="oh-eye" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#f2fdff" />
          <stop offset="1" stopColor="#5fd0ff" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="232" rx="78" ry="9" fill="rgba(0,10,40,.35)" />
      <path d="M104 196 L96 238 L120 226 L144 238 L136 196Z" fill="#0c2b78" stroke="#04153a" strokeWidth="4" strokeLinejoin="round" />
      <g className="oh-body">
        <path d="M120 86 C160 86 178 120 174 158 C171 194 148 214 120 214 C92 214 69 194 66 158 C62 120 80 86 120 86Z" fill="url(#oh-body)" stroke="#04153a" strokeWidth="5" strokeLinejoin="round" />
        <path d="M120 112 C146 114 158 138 154 164 C151 190 138 204 120 204 C102 204 89 190 86 164 C82 138 94 114 120 112Z" fill="#9bdcff" />
        <path d="M100 138 q20 14 40 0 M96 158 q24 16 48 0 M100 178 q20 14 40 0" stroke="#3b92ff" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M72 118 C48 140 46 190 68 214 C84 196 90 152 86 122Z" fill="url(#oh-wing)" stroke="#04153a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M168 118 C192 140 194 190 172 214 C156 196 150 152 154 122Z" fill="url(#oh-wing)" stroke="#04153a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M70 146 C64 164 66 184 74 198 M170 146 C176 164 174 184 166 198" stroke="#8fd3ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
      </g>
      <g fill="#f5b942" stroke="#04153a" strokeWidth="3" strokeLinejoin="round">
        <path d="M96 210 l-8 14 6 2 6-12z M106 212 l-3 15 6 1 3-14z M116 212 l1 15 6-1-2-14z" />
        <path d="M144 210 l8 14 -6 2 -6-12z M134 212 l3 15 -6 1 -3-14z M124 212 l-1 15 -6-1 2-14z" />
      </g>
      <g className="oh-head" style={{ transformOrigin: "120px 130px" }}>
        <path d="M62 44 L88 78 Q120 66 152 78 L178 44 L180 106 Q180 146 120 148 Q60 146 60 106Z" fill="url(#oh-body)" stroke="#04153a" strokeWidth="5" strokeLinejoin="round" />
        <path d="M70 52 L90 80 M170 52 L150 80" stroke="#9bdcff" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="94" cy="108" rx="24" ry="21" fill="#9bdcff" stroke="#04153a" strokeWidth="3" />
        <ellipse cx="146" cy="108" rx="24" ry="21" fill="#9bdcff" stroke="#04153a" strokeWidth="3" />
        <g className="oh-eyes">
          <circle cx="96" cy="110" r="12.5" fill="url(#oh-eye)" />
          <circle cx="144" cy="110" r="12.5" fill="url(#oh-eye)" />
          <circle className="oh-pupil" cx="96" cy="110" r="5.6" fill="#04153a" />
          <circle className="oh-pupil" cx="144" cy="110" r="5.6" fill="#04153a" />
        </g>
        <path d="M68 92 L116 108 L116 98 L74 82Z M172 92 L124 108 L124 98 L166 82Z" fill="#04153a" />
        <path d="M120 112 L110 128 L120 144 L130 128Z" fill="#e6f0ff" stroke="#04153a" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
