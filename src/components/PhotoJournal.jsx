import { useRef, useState } from 'react';
import './PhotoJournal.css';

// Frame numbers match the original gallery's contact sheet.
const italy = {
  title: 'Italy on film',
  roll: '01',
  description: 'I brought a roll of Kodak 35mm to Italy. Here are five favorites, from spritzes on the steps to a castle wedding.',
  url: 'https://italy-kodak.apps.grok.bot/',
  total: 37,
  path: `${import.meta.env.BASE_URL}film/italy/`,
  frames: [
    { id: '10', caption: 'Florence at dusk', alt: 'The dome of Florence Cathedral above the rooftops under a deep blue sky' },
    { id: '13', caption: 'Spritz break', alt: 'Three friends sharing drinks on the stone steps of a sunny piazza' },
    { id: '21', caption: 'Overlooking Rome', alt: 'A traveler between two marble columns looking out over Rome' },
    { id: '27', caption: 'Positano beach', alt: 'Beachgoers below the pastel houses climbing the hillside in Positano' },
    { id: '34', caption: 'A castle wedding', alt: 'Newlyweds waving to guests under string lights at the castle wedding' },
  ],
};

function FilmRoll({ album }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const { frames, path } = album;
  const current = frames[index];

  function step(direction) {
    setIndex(i => (i + direction + frames.length) % frames.length);
  }

  function handleKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  }

  function handleSwipe(event) {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.clientX;
    const dy = event.changedTouches[0].clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }

  return (
    <div className="container film-roll" onKeyDown={handleKey}>
      <div className="film-intro">
        <div className="film-label">
          <svg width="23" height="20" viewBox="0 0 23 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M1 5h5l2-3h7l2 3h5v13H1z" />
            <circle cx="11.5" cy="11" r="4" />
          </svg>
          Photo journal <span>Roll {album.roll}</span>
        </div>
        <h2 id="photos-title">{album.title}</h2>
        <p>{album.description}</p>
      </div>

      <figure className="film-print">
        <img
          className="film-photo"
          src={`${path}${current.id}.webp`}
          alt={current.alt}
          width="1320"
          height="880"
          loading="lazy"
          decoding="async"
          onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={handleSwipe}
        />
        <figcaption>
          <span className="film-caption" aria-live="polite" aria-atomic="true">
            <span className="film-number">Frame {current.id}</span>
            {current.caption}
          </span>
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" fill="none" aria-hidden="true">
              <path d="M21 12H3m8-8-8 8 8 8" />
            </svg>
          </button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" fill="none" aria-hidden="true">
              <path d="M3 12h18m-8-8 8 8-8 8" />
            </svg>
          </button>
        </figcaption>
      </figure>

      <div className="film-strip" role="group" aria-label="Choose a photo">
        {frames.map(({ id, caption }, i) => (
          <button
            type="button"
            key={id}
            aria-label={`Show frame ${id}, ${caption}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <img src={`${path}${id}-thumb.webp`} alt="" width="180" height="120" loading="lazy" />
          </button>
        ))}
      </div>

      <a className="film-link btn btn-primary" href={album.url} target="_blank" rel="noopener noreferrer">
        View all {album.total} frames
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M5 19 19 5M5 5h14v14" />
        </svg>
      </a>
    </div>
  );
}

export default function PhotoJournal() {
  return (
    <section id="photos" className="photo-journal" aria-labelledby="photos-title">
      <FilmRoll album={italy} />
    </section>
  );
}
