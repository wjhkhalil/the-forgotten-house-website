import Reveal from './Reveal.jsx';
import { PLAY_STORE_URL } from './seo.js';

function Snow() {
  return <div className="snow" aria-hidden="true"><span className="snow-far" /><span className="snow-near" /></div>;
}

// The eight lanterns and the wall lamp, where they hang in the picture.
const lanterns = [[488, 148], [587, 164], [691, 180], [798, 180], [913, 189], [1026, 185], [1153, 168], [1258, 148], [763, 350]];

/* Laid over the picture and cropped in the same way, so each glow stays on its lantern. */
function LanternGlow() {
  return <svg className="lantern-glow" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs><radialGradient id="lantern-light"><stop offset="0" stopColor="#ffdf9a" stopOpacity=".95" /><stop offset=".28" stopColor="#ffb14a" stopOpacity=".5" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient></defs>
    {lanterns.map(([x, y], index) => <circle key={x} cx={x} cy={y} r="95" fill="url(#lantern-light)" style={{ animationDuration: `${3.4 + (index * 7 % 5) * 0.6}s`, animationDelay: `${-index * 1.3}s` }} />)}
  </svg>;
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

/* Twelve doors in the lane. The lanterns light one after another when the reader
   reaches them, and the last door stays dark. */
function TwelveDoors() {
  return <svg className="twelve-doors" viewBox="0 0 400 330" role="img" aria-label="Twelve doors. Eleven have a lit lantern, and the last one has none.">
    <defs><radialGradient id="door-light"><stop offset="0" stopColor="#ffd58a" stopOpacity=".85" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient></defs>
    {Array.from({ length: 12 }, (_, door) => <g key={door} transform={`translate(${(door % 4) * 100 + 50} ${Math.floor(door / 4) * 110})`}>
      <path className="door" d="M-24 104V54a24 24 0 0 1 48 0v50z" />
      <path className="door-line" d="M0 32v72M-32 104h64" />
      {door < 11 && <g className="door-lantern" style={{ transitionDelay: `${0.4 + door * 0.22}s` }}>
        <circle cx="0" cy="42" r="42" fill="url(#door-light)" />
        <path className="lantern-body" d="M0 24v7M-6 31h12l4 6v11l-4 6H-6l-4-6V37z" />
      </g>}
    </g>)}
  </svg>;
}

const intros = {
  'winter-house': {
    Falling: Snow,
    Picture: StoppedClock,
    lead: 'It is always the same evening here, at one minute to midnight.',
    copy: 'Five new rooms and 40 hidden objects. Rub away the frost, search by the light of a match, and find the missing hand of the great clock.',
  },
  'crescent-nights': {
    Falling: LanternGlow,
    Picture: TwelveDoors,
    lead: 'Twelve doors in Lantern Lane. One has never had a lantern.',
    copy: 'Four new rooms and 35 hidden objects. Search a dark bazaar by lantern light, wipe the steam from a busy kitchen, and find out who the Night Neighbour is.',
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
