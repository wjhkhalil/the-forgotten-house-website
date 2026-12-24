import Reveal from './Reveal.jsx';
import { rooms } from './winterHouse.js';
import { PLAY_STORE_URL } from './seo.js';

export function Snow() {
  return <div className="snow" aria-hidden="true"><span className="snow-far" /><span className="snow-near" /></div>;
}

/* The clock in the story has stopped at one minute to midnight. */
function StoppedClock() {
  return <svg className="stopped-clock" viewBox="0 0 100 100" role="img" aria-label="A clock stopped at one minute to midnight">
    <circle cx="50" cy="50" r="47" />
    {Array.from({ length: 12 }, (_, hour) => <line key={hour} x1="50" y1="8" x2="50" y2={hour % 3 ? 12 : 16} transform={`rotate(${hour * 30} 50 50)`} />)}
    <line className="hour-hand" x1="50" y1="54" x2="50" y2="28" transform="rotate(-0.5 50 50)" />
    <line className="minute-hand" x1="50" y1="57" x2="50" y2="14" transform="rotate(-6 50 50)" />
  </svg>;
}

export default function WinterHouse() {
  return <section className="winter" id="winter-house">
    <div className="winter-inner">
      <Reveal className="winter-intro">
        <StoppedClock />
        <div>
          <p className="eyebrow">Holiday Special</p>
          <h2>The Winter House</h2>
          <p className="winter-lead">It is always the same evening here, at one minute to midnight.</p>
          <p>Five new rooms and 40 hidden objects. Rub away the frost, search by the light of a match, and find the missing hand of the great clock.</p>
        </div>
      </Reveal>
      <ol className="winter-rooms">{rooms.map(([title, copy, image, alt]) => <li key={image}><Reveal>
        <img src={`/assets/${image}.webp`} srcSet={`/assets/${image}-800.webp 800w, /assets/${image}.webp 1200w`} sizes="(max-width: 760px) 100vw, 560px" alt={alt} width="1200" height="675" loading="lazy" decoding="async" />
        <h3>{title}</h3>
        <p>{copy}</p>
      </Reveal></li>)}</ol>
      <Reveal className="winter-close">
        <p>Open in the game until <strong>10 January</strong>. It is free, and you can start it from the main menu.</p>
        <a className="button primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Get it on Google Play <span>→</span></a>
      </Reveal>
    </div>
  </section>;
}
