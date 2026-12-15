'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface GalleryPhoto {
  src: string;
  caption: string;
}

type GalleryMode = 'editorial' | 'sheet';

/**
 * Case photos with ZettaJoule-inspired mode tabs (`Editorial` vs `Contact sheet`)
 * and a full-screen keyboard-accessible viewer (arrows + Esc).
 */
export default function CaseGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [mode, setMode] = useState<GalleryMode>('editorial');
  const [open, setOpen] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);

  const go = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) =>
        i === null ? i : (i + dir + photos.length) % photos.length
      ),
    [photos.length]
  );

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, go]);

  if (photos.length === 0) return null;

  // Editorial layout: wide lead + even grid below; Contact sheet shows every frame
  const rest = photos.length - 1;
  const shown = rest >= 6 ? 6 : rest >= 4 ? 4 : rest >= 2 ? 2 : rest;
  const editorialVisible = photos.slice(0, 1 + shown);
  const visible = mode === 'sheet' ? photos : editorialVisible;
  const hidden = mode === 'editorial' ? photos.length - editorialVisible.length : 0;

  return (
    <>
      <div className="zj-gallery-controls">
        <div className="zj-tabs" role="tablist" aria-label="Gallery view">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'editorial'}
            className={`zj-tab ${mode === 'editorial' ? 'is-active' : ''}`}
            onClick={() => setMode('editorial')}
          >
            Editorial
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'sheet'}
            className={`zj-tab ${mode === 'sheet' ? 'is-active' : ''}`}
            onClick={() => setMode('sheet')}
          >
            Contact sheet ({photos.length})
          </button>
        </div>
        <p className="zj-gallery-hint">Tap any frame to inspect full screen</p>
      </div>

      <ul
        className={
          mode === 'sheet'
            ? 'zj-sheet-grid'
            : `s-gallery ${shown === 6 ? '' : 's-gallery--2'}`
        }
      >
        {visible.map((p, i) => (
          <li
            key={p.src}
            className={mode === 'editorial' && i === 0 ? 's-gallery__lead' : ''}
          >
            <button
              type="button"
              className="s-gallery__item zj-gallery-item"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.caption}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.caption} loading="lazy" />
              <span className="zj-gallery-item__idx" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {hidden > 0 && (
        <button
          type="button"
          className="zj-split-btn zj-gallery-more"
          onClick={() => setMode('sheet')}
        >
          <span className="zj-split-btn__icon" aria-hidden="true">
            +
          </span>
          <span className="zj-split-btn__label">
            Show all {photos.length} frames
          </span>
        </button>
      )}

      {open !== null && (
        <div
          className="s-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${open + 1} of ${photos.length}`}
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            className="film-lightbox__close"
            onClick={close}
          >
            <span>Close</span>
            <span aria-hidden="true">✕</span>
          </button>

          <figure
            className="s-viewer__frame"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photos[open].src} alt={photos[open].caption} />
            <figcaption>
              <span>
                {String(open + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              {photos[open].caption}
            </figcaption>
          </figure>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="s-viewer__nav s-viewer__nav--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous photo"
              >
                ←
              </button>
              <button
                type="button"
                className="s-viewer__nav s-viewer__nav--next"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next photo"
              >
                →
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
