import React, { useEffect, useRef, useState } from 'react';

/** Small red-dot pill shown above section headings. */
export const SectionTag: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`section-tag ${className}`}>{children}</span>
);

/** Fades its children in once they scroll into view. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
}> = ({ children, className = '', delay = 0, as = 'div' }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
};

/** Glossy red ribbon used behind the hero and the closing CTA. */
export const BrandSwoosh: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 800 800"
    className={`hero-swoosh pointer-events-none ${className}`}
    fill="none"
  >
    <defs>
      <linearGradient id="swoosh-body" x1="120" y1="0" x2="700" y2="800" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFE4E6" stopOpacity="0" />
        <stop offset="0.22" stopColor="#FB7185" />
        <stop offset="0.48" stopColor="#E11D48" />
        <stop offset="0.72" stopColor="#9F1239" />
        <stop offset="1" stopColor="#1A0A0F" />
      </linearGradient>
      <linearGradient id="swoosh-shine" x1="200" y1="40" x2="620" y2="760" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.35" stopColor="#fff" stopOpacity="0.85" />
        <stop offset="0.6" stopColor="#fff" stopOpacity="0.15" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <filter id="swoosh-soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
      <filter id="swoosh-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="40" />
      </filter>
    </defs>
    <path d="M150 -40 C 560 60, 760 330, 560 860" stroke="#E11D48" strokeOpacity="0.35" strokeWidth="190" filter="url(#swoosh-glow)" />
    <path d="M150 -40 C 560 60, 760 330, 560 860" stroke="url(#swoosh-body)" strokeWidth="150" strokeLinecap="round" filter="url(#swoosh-soft)" />
    <path d="M120 -30 C 520 70, 700 330, 520 860" stroke="url(#swoosh-shine)" strokeWidth="18" strokeLinecap="round" filter="url(#swoosh-soft)" />
    <path d="M250 -40 C 640 90, 780 380, 640 860" stroke="#1A0A0F" strokeOpacity="0.55" strokeWidth="40" filter="url(#swoosh-soft)" />
  </svg>
);
