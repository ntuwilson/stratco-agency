'use client';

import React, { useState } from 'react';
import { CASES, WORK_PAGE, type SectorKey } from '@/data/siteCopy';
import WorkCards from '@/components/site/WorkCards';

/**
 * Work index using the ZettaJoule design system: warm-stone header band,
 * horizontal tab bar with bottom active indicator, and featured split + grid.
 */
export default function WorkIndex() {
  const [filter, setFilter] = useState<'all' | SectorKey>('all');
  const shown = CASES.filter((c) => filter === 'all' || c.sector === filter);

  return (
    <>
      <section className="zj-index-head">
        <div className="container">
          <p className="zj-dot-label">
            <span className="zj-dot" aria-hidden="true" />
            Portfolio · Uganda
          </p>
          <div className="zj-index-head__grid">
            <h1 className="zj-h1">{WORK_PAGE.heading}</h1>
            <p className="zj-case-lead">{WORK_PAGE.line}</p>
          </div>

          <div
            className="zj-tabs zj-tabs--index"
            role="tablist"
            aria-label="Filter by sector"
          >
            {WORK_PAGE.filters.map((f) => {
              const count =
                f.key === 'all'
                  ? CASES.length
                  : CASES.filter((c) => c.sector === f.key).length;
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  className={`zj-tab ${active ? 'is-active' : ''}`}
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                >
                  <span>{f.name}</span>
                  <span className="zj-tab__count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="s-section s-section--light">
        <div className="container">
          {shown.length === 0 ? (
            <div className="zj-empty-box" role="status">
              <p>
                No published case study in this sector yet — share your brief if
                you’d like to view relevant work privately.
              </p>
              <a href="/#contact" className="zj-split-btn">
                <span className="zj-split-btn__icon" aria-hidden="true">
                  ↗
                </span>
                <span className="zj-split-btn__label">Share your brief</span>
              </a>
            </div>
          ) : (
            <WorkCards cases={shown} featured headingTag="h2" />
          )}
        </div>
      </section>
    </>
  );
}
