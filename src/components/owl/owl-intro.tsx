"use client";

import { useEffect, useRef, useState } from "react";


/** Stylised owl in the SmartStudy logo palette: perched (wings folded) and flying (wings open). */
function IntroOwl() {
  return (
    <svg className="intro-owl" viewBox="0 0 480 250" aria-hidden="true">
      <defs>
        <linearGradient id="ow-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b83f0" />
          <stop offset="1" stopColor="#0f3f9c" />
        </linearGradient>
        <linearGradient id="ow-wing" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1b6fe0" />
          <stop offset="1" stopColor="#0a2a6b" />
        </linearGradient>
        <radialGradient id="ow-eye" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#e9fbff" />
          <stop offset="1" stopColor="#53cbff" />
        </radialGradient>
      </defs>

      <g transform="translate(120 0)">
        {/* open wings (flight) */}
        <g className="ow-wing ow-wing--l" style={{ transformOrigin: "80px 130px" }}>
          <path
            d="M82 116 C40 86 -28 78 -104 104 C-76 112 -66 124 -58 134 C-44 128 -32 136 -24 148 C-10 144 6 152 14 164 C44 162 66 152 82 142Z"
            fill="url(#ow-wing)"
            stroke="#04153a"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M70 120 C20 100 -30 100 -76 112 M70 130 C24 118 -14 122 -40 134 M72 140 C40 136 14 142 4 154" stroke="#6fc3ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75" />
        </g>
        <g className="ow-wing ow-wing--r" style={{ transformOrigin: "160px 130px" }}>
          <path
            d="M158 116 C200 86 268 78 344 104 C316 112 306 124 298 134 C284 128 272 136 264 148 C250 144 234 152 226 164 C196 162 174 152 158 142Z"
            fill="url(#ow-wing)"
            stroke="#04153a"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M170 120 C220 100 270 100 316 112 M170 130 C216 118 254 122 280 134 M168 140 C200 136 226 142 236 154" stroke="#6fc3ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75" />
        </g>

        {/* tail */}
        <path className="ow-tail" d="M104 196 L96 238 L120 226 L144 238 L136 196Z" fill="#0a2a6b" stroke="#04153a" strokeWidth="4" strokeLinejoin="round" />

        {/* body */}
        <g className="ow-body">
          <path d="M120 86 C160 86 178 120 174 158 C171 194 148 214 120 214 C92 214 69 194 66 158 C62 120 80 86 120 86Z" fill="url(#ow-body)" stroke="#04153a" strokeWidth="5" strokeLinejoin="round" />
          <path d="M120 112 C146 114 158 138 154 164 C151 190 138 204 120 204 C102 204 89 190 86 164 C82 138 94 114 120 112Z" fill="#8fd3ff" />
          <path d="M100 138 q20 14 40 0 M96 158 q24 16 48 0 M100 178 q20 14 40 0" stroke="#2b83f0" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* folded wings (perched) */}
          <g className="ow-folded">
            <path d="M72 118 C48 140 46 190 68 214 C84 196 90 152 86 122Z" fill="url(#ow-wing)" stroke="#04153a" strokeWidth="4" strokeLinejoin="round" />
            <path d="M168 118 C192 140 194 190 172 214 C156 196 150 152 154 122Z" fill="url(#ow-wing)" stroke="#04153a" strokeWidth="4" strokeLinejoin="round" />
            <path d="M70 146 C64 164 66 184 74 198 M170 146 C176 164 174 184 166 198" stroke="#6fc3ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
          </g>
        </g>

        {/* feet */}
        <g className="ow-feet" fill="#f5b942" stroke="#04153a" strokeWidth="3" strokeLinejoin="round">
          <path d="M96 210 l-8 14 6 2 6-12z M106 212 l-3 15 6 1 3-14z M116 212 l1 15 6-1-2-14z" />
          <path d="M144 210 l8 14 -6 2 -6-12z M134 212 l3 15 -6 1 -3-14z M124 212 l-1 15 -6-1 2-14z" />
        </g>

        {/* head */}
        <g className="ow-head" style={{ transformOrigin: "120px 130px" }}>
          <path d="M62 44 L88 78 Q120 66 152 78 L178 44 L180 106 Q180 146 120 148 Q60 146 60 106Z" fill="url(#ow-body)" stroke="#04153a" strokeWidth="5" strokeLinejoin="round" />
          <path d="M70 52 L90 80 M170 52 L150 80" stroke="#8fd3ff" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="94" cy="108" rx="24" ry="21" fill="#8fd3ff" stroke="#04153a" strokeWidth="3" />
          <ellipse cx="146" cy="108" rx="24" ry="21" fill="#8fd3ff" stroke="#04153a" strokeWidth="3" />
          <g className="ow-eyes">
            <circle cx="96" cy="110" r="12" fill="url(#ow-eye)" />
            <circle cx="144" cy="110" r="12" fill="url(#ow-eye)" />
            <circle className="ow-pupil" cx="97" cy="111" r="5.5" fill="#04153a" />
            <circle className="ow-pupil" cx="143" cy="111" r="5.5" fill="#04153a" />
            <circle cx="99" cy="108" r="1.8" fill="#fff" />
            <circle cx="145" cy="108" r="1.8" fill="#fff" />
          </g>
          {/* brows */}
          <path d="M68 92 L116 108 L116 98 L74 82Z M172 92 L124 108 L124 98 L166 82Z" fill="#04153a" />
          {/* beak */}
          <path d="M120 112 L110 128 L120 144 L130 128Z" fill="#e6f0ff" stroke="#04153a" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

function Branch() {
  return (
    <svg className="flyer__branch-art" viewBox="0 0 700 90" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5f3a" />
          <stop offset="1" stopColor="#3f2916" />
        </linearGradient>
      </defs>
      <path d="M-10 30 C120 22 260 38 400 30 C520 24 620 34 710 28 L710 56 C620 62 520 50 400 58 C260 66 120 54 -10 60Z" fill="url(#fb)" stroke="#24170b" strokeWidth="3" />
      <path d="M20 38 C150 32 280 44 410 38 M430 42 C520 38 620 44 690 38" stroke="#b78552" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".55" />
      <path d="M520 56 C540 70 565 80 590 82" stroke="#4d321c" strokeWidth="8" strokeLinecap="round" fill="none" />
      {[[590, 82, 20], [575, 74, 80], [330, 60, 150]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <path className="ow-leaf" style={{ animationDelay: `${i * 0.4}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y} q22 -22 46 -5 q-20 26 -46 5z`} fill={i % 2 ? "#3fb6a8" : "#2f9fe6"} stroke="#04153a" strokeWidth="2" opacity=".92" />
        </g>
      ))}
    </svg>
  );
}

type Phase = "perch" | "takeoff" | "fly";

/**
 * Home-page entrance. A self-contained dusk scene (its own sky, moon and branch) fills the screen.
 * The owl perches, looks around, crouches and flies off; as it lifts off the sky dissolves and the
 * home page appears underneath. Nothing to skip. Plays on every load of "/".
 */
export function OwlIntro() {
  const [phase, setPhase] = useState<Phase>("perch");
  const [done, setDone] = useState(false);
  const skyRef = useRef<HTMLDivElement | null>(null);
  const liftRef = useRef<HTMLDivElement | null>(null);
  const branchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "1") return;

    const target = document.querySelector<HTMLElement>(".hero2__owl");
    const finish = (landed: boolean) => {
      delete root.dataset.intro;
      if (landed) target?.classList.add("hero2__owl--landed");
      setDone(true);
      window.dispatchEvent(new Event("smartstudy:intro-done"));
    };

    const sky = skyRef.current;
    const lift = liftRef.current;
    const branch = branchRef.current;
    if (!sky || !lift || !branch || window.scrollY > 120) {
      finish(false);
      return;
    }

    const timers: number[] = [];
    const animations: Animation[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const h = lift.getBoundingClientRect().height || 240;

    animations.push(
      branch.animate([{ transform: "translateX(-110%)" }, { transform: "translateX(0)" }], { duration: 1000, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }),
      lift.animate(
        [
          { transform: "translateY(-90px) scale(.94)", opacity: 0 },
          { transform: "translateY(0) scale(1)", opacity: 1 }
        ],
        { duration: 800, delay: 400, easing: "cubic-bezier(.2,.9,.25,1.15)", fill: "both" }
      )
    );

    at(2300, () => {
      setPhase("takeoff");
      animations.push(lift.animate([{ transform: "translateY(0) scale(1)" }, { transform: "translateY(10px) scale(1.05,.92)" }], { duration: 420, easing: "ease-in-out", fill: "forwards" }));
    });

    at(2750, () => {
      setPhase("fly");
      animations.push(
        lift.animate(
          [
            { transform: "translate(0,10px) scale(1.05,.92) rotate(0deg)", offset: 0, easing: "cubic-bezier(.2,.8,.3,1)" },
            { transform: `translate(${vw * 0.05}px, ${-h * 0.8}px) scale(1.12) rotate(-6deg)`, offset: 0.28, easing: "ease-in" },
            { transform: `translate(${vw * 0.62}px, ${-vh * 0.8}px) scale(.55) rotate(-12deg)`, offset: 1 }
          ],
          { duration: 1650, fill: "forwards" }
        ),
        branch.animate([{ transform: "translateX(0)", opacity: 1 }, { transform: "translateX(-45%)", opacity: 0 }], { duration: 900, delay: 300, easing: "ease-in", fill: "forwards" }),
        // the sky dissolves as the owl leaves, revealing the home page behind it
        sky.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1150, delay: 250, easing: "ease-in-out", fill: "forwards" })
      );
    });

    at(2750 + 1700, () => finish(true));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      animations.forEach((a) => a.cancel());
    };
  }, []);

  if (done) return null;

  return (
    <div className={`flyer flyer--${phase}`} aria-hidden="true">
      <div ref={skyRef} className="flyer__sky">
        <i className="flyer__moon" />
        <i className="flyer__stars" />
        <i className="flyer__mist" />
      </div>
      <div className="flyer__scene">
        <div ref={branchRef} className="flyer__branch"><Branch /></div>
        <div className="flyer__owl">
          <div ref={liftRef} className="flyer__lift"><IntroOwl /></div>
        </div>
      </div>
    </div>
  );
}
