'use client';

import { useEffect } from 'react';

// Elements that rise in on vertical scroll. Horizontal rail items (.s-vcard,
// .s-hw__pair) and gallery tiles stay visible immediately so off-screen slides
// never remain stuck at opacity 0 on mobile.
const SELECTOR = [
  '.s-section .s-h2',
  '.s-section .s-label',
  '.s-hw__title',
  '.s-head__intro',
  '.s-service',
  '.s-watch__film',
  '.s-checkcard',
].join(',');

/**
 * Shared scroll reveal: fast, subtle rise with zero lag on mobile scrolling.
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    els.forEach((el) => {
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((c) =>
            (c as HTMLElement).matches(SELECTOR)
          )
        : [];
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 50}ms`);
      if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
        el.classList.add('is-in');
      }
      el.classList.add('s-reveal');
    });
    document.documentElement.classList.add('js-reveal');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px 60px 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
