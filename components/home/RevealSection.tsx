"use client";

import { useEffect, useState } from "react";

export interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function RevealSection({
  children,
  className = "",
  id,
}: RevealSectionProps) {
  const [visible, setVisible] = useState(() => !id);

  useEffect(() => {
    if (!id) {
      return;
    }

    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [id]);

  return (
    <section
      id={id}
      className={`transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </section>
  );
}

export default RevealSection;
