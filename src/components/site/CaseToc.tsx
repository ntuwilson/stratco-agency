'use client';

import React, { useEffect, useState } from 'react';

export interface TocItem {
  id: string;
  num: string;
  label: string;
}

/**
 * Sticky left-hand section index (ZettaJoule article-page pattern) with
 * scroll-spy active indicator and a compact split-square CTA.
 */
export default function CaseToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="zj-toc" aria-label="On this page">
      <p className="zj-micro-label">On this page</p>
      <nav className="zj-toc__nav">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`zj-toc__link ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => setActiveId(item.id)}
            >
              <span className="zj-toc__num">{item.num}</span>
              <span className="zj-toc__text">{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="zj-toc__cta">
        <p className="zj-toc__cta-title">Planning a similar project?</p>
        <a href="/#contact" className="zj-split-btn zj-split-btn--sm">
          <span className="zj-split-btn__icon" aria-hidden="true">
            ↗
          </span>
          <span className="zj-split-btn__label">Share your brief</span>
        </a>
      </div>
    </aside>
  );
}
