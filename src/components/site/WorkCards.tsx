import React from 'react';
import { CASE_STUDIES } from '@/data/stratcoData';
import type { CaseCopy } from '@/data/siteCopy';

function caseImage(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug)?.image ?? '';
}

/**
 * ZettaJoule-inspired work display:
 * - Featured horizontal split card for the lead project (7-col image + 5-col
 *   warm-stone metadata panel with 2-part split-square CTA)
 * - Matched 2-column hairline editorial cards below with top-rule wipe links
 */
export default function WorkCards({
  cases,
  featured = false,
  headingTag = 'h3',
}: {
  cases: CaseCopy[];
  featured?: boolean;
  headingTag?: 'h2' | 'h3';
}) {
  if (cases.length === 0) return null;

  const showFeatured = featured && cases.length >= 1;
  const lead = showFeatured ? cases[0] : null;
  const rest = showFeatured ? cases.slice(1) : cases;
  const Heading = headingTag;

  return (
    <div className="zj-work-stack" aria-live="polite">
      {lead && (
        <a href={`/work/${lead.slug}/`} className="zj-featured-card">
          <div className="zj-featured-card__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={caseImage(lead.slug)} alt={lead.name} loading="lazy" />
            <span className="zj-media-badge">
              <strong>{lead.figure.value}</strong> {lead.figure.label}
            </span>
          </div>

          <div className="zj-featured-card__panel">
            <div className="zj-featured-card__top">
              <p className="zj-dot-label">
                <span className="zj-dot" aria-hidden="true" />
                {lead.sectorLabel}
              </p>
              <Heading className="zj-featured-card__title">{lead.name}</Heading>
              <p className="zj-featured-card__text">{lead.oneLine}</p>
            </div>

            <div className="zj-featured-card__foot">
              <div className="zj-featured-card__meta">
                <span>{lead.where}</span>
                <span aria-hidden="true">·</span>
                <span>{lead.year}</span>
              </div>
              <span className="zj-split-btn">
                <span className="zj-split-btn__icon" aria-hidden="true">
                  →
                </span>
                <span className="zj-split-btn__label">View case study</span>
              </span>
            </div>
          </div>
        </a>
      )}

      {rest.length > 0 && (
        <ul className={`zj-work-grid ${rest.length === 1 ? 'zj-work-grid--single' : ''}`}>
          {rest.map((c) => (
            <li key={c.slug}>
              <a href={`/work/${c.slug}/`} className="zj-work-card">
                <div className="zj-work-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={caseImage(c.slug)} alt={c.name} loading="lazy" />
                  <span className="zj-media-badge">
                    <strong>{c.figure.value}</strong> {c.figure.label}
                  </span>
                  {c.film && <span className="zj-film-pill">Film · 2:17</span>}
                </div>

                <div className="zj-work-card__body">
                  <div className="zj-work-card__eyebrow">
                    <p className="zj-dot-label">
                      <span className="zj-dot" aria-hidden="true" />
                      {c.sectorLabel}
                    </p>
                    <span className="zj-work-card__year">{c.year}</span>
                  </div>

                  <Heading className="zj-work-card__title">{c.name}</Heading>
                  <p className="zj-work-card__text">{c.oneLine}</p>

                  <div className="zj-work-card__foot">
                    <span className="zj-work-card__where">{c.where}</span>
                    <span className="zj-work-card__arrow">
                      View case study <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
