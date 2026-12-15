import React from 'react';
import SiteNav from '@/components/site/SiteNav';
import SiteFooter from '@/components/site/SiteFooter';
import CaseGallery, { type GalleryPhoto } from '@/components/site/CaseGallery';
import CaseToc, { type TocItem } from '@/components/site/CaseToc';
import WorkCards from '@/components/site/WorkCards';
import Reveal from '@/components/site/Reveal';
import FilmButton from '@/components/site/FilmButton';
import VideoTestimonials from '@/components/site/VideoTestimonials';
import { VIDEO_TESTIMONIALS, type CaseCopy } from '@/data/siteCopy';

/**
 * Case study detail page structured on the ZettaJoule design system:
 * 01. Warm-stone editorial header band (breadcrumb, 12-col split, vertical-line
 *     lead, metric callout, 2-part split-square CTA, full-bleed 4px hero media)
 * 02. White reading band with sticky left section index + structured body:
 *     - 01 The brief
 *     - 02 Key specifications (dark dotted-grid hairline spec table)
 *     - 03 What we delivered (hairline-ruled numbered rows)
 *     - 04 The result (+ participant quote callout when available)
 * 03. Warm-stone field gallery with Editorial / Contact sheet switcher
 * 04. Impact voices (for film projects with participant testimonials)
 * 05. Related work 2-column strip + dark #1B1B1B closing CTA band
 */
export default function CaseStudyView({
  item,
  image,
  photos,
  related,
}: {
  item: CaseCopy;
  image: string;
  photos: GalleryPhoto[];
  related: CaseCopy[];
}) {
  const tocItems: TocItem[] = [
    { id: 'brief', num: '01', label: 'The brief' },
    { id: 'specs', num: '02', label: 'Key specifications' },
    { id: 'delivery', num: '03', label: 'What we delivered' },
    { id: 'result', num: '04', label: 'The result' },
    ...(photos.length > 0
      ? [{ id: 'gallery', num: '05', label: 'In pictures' }]
      : []),
    ...(item.film
      ? [{ id: 'voices', num: '06', label: 'Impact voices' }]
      : []),
  ];

  const specRows: { label: string; value: string; accent?: boolean }[] = [
    { label: 'Client', value: item.client },
    ...(item.partners ? [{ label: 'Partners', value: item.partners }] : []),
    { label: 'Coverage', value: item.where },
    { label: 'Timeline', value: item.year },
    { label: 'Sector', value: item.sectorLabel },
    { label: 'Scope', value: item.deliveryModel },
    {
      label: 'Headline reach',
      value: `${item.figure.value} ${item.figure.label}`,
      accent: true,
    },
  ];

  return (
    <div className="s-site">
      <SiteNav />

      <main>
        {/* 1. Warm-stone editorial header band */}
        <section className="zj-case-hero">
          <div className="container">
            <div className="zj-case-hero__meta-bar">
              <nav className="zj-breadcrumb" aria-label="Breadcrumb">
                <a href="/work/">Work</a>
                <span aria-hidden="true">/</span>
                <span>{item.sectorLabel}</span>
              </nav>
              <p className="zj-case-hero__stamp">
                <span className="zj-dot" aria-hidden="true" />
                <span>{item.year}</span>
                <span aria-hidden="true">•</span>
                <span>{item.where}</span>
              </p>
            </div>

            <div className="zj-case-hero__grid">
              <div className="zj-case-hero__title-col">
                <h1 className="zj-h1">{item.name}</h1>
                <p className="zj-case-lead">{item.oneLine}</p>
              </div>

              <div className="zj-case-hero__metric-col">
                <div className="zj-metric-box">
                  <span className="zj-micro-label">Headline impact</span>
                  <p className="zj-metric-box__val">
                    <strong>{item.figure.value}</strong>
                    <span>{item.figure.label}</span>
                  </p>
                </div>

                {item.film ? (
                  <FilmButton
                    className="zj-split-btn zj-split-btn--solid"
                    playIcon={false}
                    ariaLabel={`Watch ${item.filmTitle ?? item.name}, 2:17`}
                  >
                    <span className="zj-split-btn__icon" aria-hidden="true">
                      ▶
                    </span>
                    <span className="zj-split-btn__label">
                      Watch {item.filmTitle ?? 'programme film'} · 2:17
                    </span>
                  </FilmButton>
                ) : (
                  <a href="#gallery" className="zj-split-btn">
                    <span className="zj-split-btn__icon" aria-hidden="true">
                      ↓
                    </span>
                    <span className="zj-split-btn__label">
                      View {photos.length} field photos
                    </span>
                  </a>
                )}
              </div>
            </div>

            <figure className="zj-case-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.film ? '/video/stratco-film-poster.jpg' : image}
                alt={item.name}
              />
              {item.film && (
                <>
                  <span className="zj-case-media__shade" aria-hidden="true" />
                  <FilmButton
                    className="zj-case-media__play"
                    playIcon={false}
                    ariaLabel={`Play programme film: ${item.filmTitle ?? item.name}`}
                  >
                    <span className="zj-case-media__play-btn" aria-hidden="true">
                      <svg viewBox="0 0 12 14">
                        <path d="M0 0v14l12-7z" fill="currentColor" />
                      </svg>
                    </span>
                    <span className="zj-case-media__caption">
                      <span className="zj-case-media__kicker">
                        Programme film · 2:17
                      </span>
                      <strong>{item.filmTitle ?? item.name}</strong>
                    </span>
                  </FilmButton>
                </>
              )}
            </figure>
          </div>
        </section>

        {/* 2. White editorial body with sticky left section index */}
        <section className="s-section s-section--light zj-reading-band">
          <div className="container zj-reading-grid">
            <CaseToc items={tocItems} />

            <div className="zj-reading-content">
              {/* 01 The brief */}
              <div id="brief" className="zj-chapter">
                <p className="zj-dot-label">
                  <span className="zj-dot" aria-hidden="true" />
                  01 / The brief
                </p>
                <p className="zj-brief-lead">{item.brief}</p>
              </div>

              {/* 02 Key specifications — dark dotted-grid blueprint card */}
              <div id="specs" className="zj-chapter">
                <div className="zj-specs-card">
                  <div className="zj-specs-card__head">
                    <p className="zj-dot-label zj-dot-label--inv">
                      <span className="zj-dot" aria-hidden="true" />
                      02 / Key specifications
                    </p>
                    <span className="zj-specs-card__code">STRATCO FIELD BRIEF</span>
                  </div>

                  <dl className="zj-specs-table">
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className={`zj-specs-row ${row.accent ? 'is-accent' : ''}`}
                      >
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* 03 What we delivered — hairline-ruled specification rows */}
              <div id="delivery" className="zj-chapter">
                <p className="zj-dot-label">
                  <span className="zj-dot" aria-hidden="true" />
                  03 / What we delivered
                </p>
                <h2 className="zj-chapter__h2">
                  Planned, shot and shipped by one crew.
                </h2>
                <ol className="zj-delivery-list">
                  {item.answer.map((step, idx) => (
                    <li key={step} className="zj-delivery-row">
                      <span className="zj-delivery-row__num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="zj-delivery-row__text">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 04 The result + optional participant quote */}
              <div id="result" className="zj-chapter">
                <div className="zj-result-card">
                  <p className="zj-dot-label">
                    <span className="zj-dot" aria-hidden="true" />
                    04 / The result
                  </p>
                  <p className="zj-result-card__lead">{item.result}</p>

                  {item.quote && (
                    <blockquote className="zj-quote">
                      <p>“{item.quote.text}”</p>
                      <footer>
                        <span className="zj-dot" aria-hidden="true" />
                        <cite>{item.quote.who}</cite>
                      </footer>
                    </blockquote>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Field gallery on warm stone */}
        {photos.length > 0 && (
          <section
            id="gallery"
            className="s-section s-section--tint zj-gallery-band"
            aria-labelledby="photos-heading"
          >
            <div className="container">
              <div className="zj-band-head">
                <div>
                  <p className="zj-dot-label">
                    <span className="zj-dot" aria-hidden="true" />
                    05 / In pictures
                  </p>
                  <h2 id="photos-heading" className="zj-h2">
                    Frames from the field
                  </h2>
                </div>
              </div>
              <CaseGallery photos={photos} />
            </div>
          </section>
        )}

        {/* 4. Impact voices (Digital Literacy for Women in the Informal Sector) */}
        {item.film && (
          <section
            id="voices"
            className="s-section s-section--light"
            aria-labelledby="vt-heading"
          >
            <div className="container">
              <div className="s-head s-head--split">
                <div>
                  <p className="zj-dot-label">
                    <span className="zj-dot" aria-hidden="true" />
                    06 / {VIDEO_TESTIMONIALS.label}
                  </p>
                  <h2 id="vt-heading" className="zj-h2">
                    {VIDEO_TESTIMONIALS.heading}
                  </h2>
                </div>
                <p className="s-head__intro">{VIDEO_TESTIMONIALS.intro}</p>
              </div>
              <VideoTestimonials />
            </div>
          </section>
        )}

        {/* 5. More selected work (ZettaJoule Related Articles 2-column strip) */}
        {related.length > 0 && (
          <section
            className="s-section s-section--tint zj-related-band"
            aria-labelledby="related-heading"
          >
            <div className="container">
              <div className="s-head">
                <div>
                  <p className="zj-dot-label">
                    <span className="zj-dot" aria-hidden="true" />
                    More selected work
                  </p>
                  <h2 id="related-heading" className="zj-h2">
                    Other projects
                  </h2>
                </div>
                <a href="/work/" className="zj-split-btn">
                  <span className="zj-split-btn__icon" aria-hidden="true">
                    →
                  </span>
                  <span className="zj-split-btn__label">All projects</span>
                </a>
              </div>
              <WorkCards cases={related} headingTag="h3" />
            </div>
          </section>
        )}

        {/* 6. Dark #1B1B1B closing CTA band */}
        <section className="s-section s-section--dark zj-closing-cta">
          <div className="container">
            <div className="s-cta-band">
              <div>
                <p className="zj-dot-label zj-dot-label--inv">
                  <span className="zj-dot" aria-hidden="true" />
                  Start a conversation
                </p>
                <h2 className="zj-h2 zj-h2--inv">Planning something similar?</h2>
              </div>
              <a href="/#contact" className="zj-split-btn zj-split-btn--inv">
                <span className="zj-split-btn__icon" aria-hidden="true">
                  ↗
                </span>
                <span className="zj-split-btn__label">Share your brief</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <Reveal />
    </div>
  );
}
