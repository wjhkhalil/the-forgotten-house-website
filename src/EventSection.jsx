import Reveal from './Reveal.jsx';
import { PLAY_STORE_URL } from './seo.js';

function Snow() {
  return <div className="snow" aria-hidden="true"><span className="snow-far" /><span className="snow-near" /></div>;
}

// Place across the page (%), size (px), seconds to fall, and when it began.
const petals = [
  [1, 17, 19.5, -5.4],
  [8, 10, 16.9, -6.1],
  [16, 15, 14.5, -18.2],
  [20, 14, 14.2, -5.2],
  [29, 17, 12.3, -11.0],
  [35, 11, 11.1, -1.4],
  [40, 9, 11.7, -4.1],
  [49, 15, 16.2, -18.7],
  [54, 10, 18.9, -13.7],
  [57, 14, 12.6, -1.9],
  [67, 17, 17.1, -5.4],
  [72, 16, 18.2, -10.0],
  [76, 10, 13.5, -2.4],
  [82, 15, 12.0, -10.5],
  [88, 16, 19.8, -3.4],
  [96, 13, 15.4, -8.7],
];

function Petals() {
  return <div className="petals" aria-hidden="true">{petals.map(([left, size, seconds, delay], index) => <span key={index} style={{ left: `${left}%`, width: size, height: size * 1.25, animationDuration: `${seconds}s`, animationDelay: `${delay}s` }} />)}</div>;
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

/* The letter from the rose garden, torn in four. The pieces come back together
   when the reader reaches it. */
function TornLetter() {
  const letter = <><span>C.,</span><span>the sundial at six.</span><span>I will wait however long it takes.</span><span>H.</span></>;
  return <div className="torn-letter">
    <p className="letter-text">{letter}</p>
    {['one', 'two', 'three', 'four'].map((piece) => <div className={`letter-piece ${piece}`} key={piece} aria-hidden="true"><div className="letter-paper">{letter}</div></div>)}
  </div>;
}

const intros = {
  'winter-house': {
    Falling: Snow,
    Picture: StoppedClock,
    lead: 'It is always the same evening here, at one minute to midnight.',
    copy: 'Five new rooms and 40 hidden objects. Rub away the frost, search by the light of a match, and find the missing hand of the great clock.',
  },
  'lovers-letters': {
    Falling: Petals,
    Picture: TornLetter,
    lead: 'Each of them believed that the other had stopped writing.',
    copy: 'Five new rooms and 43 hidden objects. Mend a torn letter, solve rhymes to find what was hidden, and learn who kept two people apart.',
  },
};

export function EventFalling({ event }) {
  const { Falling } = intros[event.id];
  return <Falling />;
}

export default function EventSection({ event }) {
  const { Picture, lead, copy } = intros[event.id];
  return <section className={`event event-${event.id}`} id={event.id}>
    <div className="event-inner">
      <Reveal className="event-intro">
        <Picture />
        <div>
          <p className="eyebrow">{event.label}</p>
          <h2>{event.name}</h2>
          <p className="event-lead">{lead}</p>
          <p>{copy}</p>
        </div>
      </Reveal>
      <ol className="event-rooms">{event.rooms.map(([title, text, image, alt]) => <li key={image}><Reveal>
        <img src={`/assets/${image}.webp`} srcSet={`/assets/${image}-800.webp 800w, /assets/${image}.webp 1200w`} sizes="(max-width: 760px) 100vw, 560px" alt={alt} width="1200" height="675" loading="lazy" decoding="async" />
        <h3>{title}</h3>
        <p>{text}</p>
      </Reveal></li>)}</ol>
      <Reveal className="event-close">
        <p>Open in the game until <strong>{event.until}</strong>. It is free, and you can start it from the main menu.</p>
        <a className="button primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Get it on Google Play <span>→</span></a>
      </Reveal>
    </div>
  </section>;
}
