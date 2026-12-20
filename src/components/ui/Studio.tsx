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

/** Glossy red ribbon (pre-rendered WebP, so no live blur filters). */
export const BrandSwoosh: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="/assets/taskmare/swoosh.webp"
    alt=""
    aria-hidden="true"
    decoding="async"
    draggable={false}
    className={`hero-swoosh pointer-events-none select-none ${className}`}
  />
);
