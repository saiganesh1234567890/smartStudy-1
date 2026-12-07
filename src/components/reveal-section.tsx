"use client";

import { CSSProperties, ElementType, ReactNode, useEffect, useRef, useState } from "react";

export function RevealSection({ children, className, as: Tag = "div", style }: { children: ReactNode; className?: string; as?: ElementType; style?: CSSProperties }) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={ref} style={style} className={visible ? `reveal-card is-visible ${className || ""}`.trim() : `reveal-card ${className || ""}`.trim()}>{children}</Tag>;
}
