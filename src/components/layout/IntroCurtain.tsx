'use client';

import { useEffect } from 'react';

const INTRO_TEXT = 'David Amayuelas';
const INTRO_STORAGE_KEY = 'cv-intro';
const LETTER_STAGGER_MS = 50;
const CLOSE_AT_MS = 2050;
const REMOVE_AFTER_MS = 480;

export function IntroCurtain() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('has-intro')) return;

    const intro = document.getElementById('intro');
    if (!intro) return;

    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        /* sessionStorage may be unavailable */
      }
      intro.classList.add('out');
      window.setTimeout(() => {
        html.classList.remove('has-intro');
      }, REMOVE_AFTER_MS);
    };

    const timer = window.setTimeout(close, CLOSE_AT_MS);
    intro.addEventListener('click', close);
    document.addEventListener('keydown', close, { once: true });

    return () => {
      window.clearTimeout(timer);
      intro.removeEventListener('click', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <div className="intro" id="intro" aria-hidden="true">
      <div className="intro-word">
        <span className="intro-letters">
          {INTRO_TEXT.split('').map((character, index) => (
            <span
              key={`${character}-${index}`}
              style={{ animationDelay: `${index * LETTER_STAGGER_MS}ms` }}
            >
              {character === ' ' ? '\u00A0' : character}
            </span>
          ))}
        </span>
        <span className="intro-dot" />
      </div>
    </div>
  );
}
