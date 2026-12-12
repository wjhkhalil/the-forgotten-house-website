import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App.jsx';
import Privacy from './Privacy.jsx';
import Terms from './Terms.jsx';
import Faq from './Faq.jsx';
import PressKit from './PressKit.jsx';
import { applySeo } from './seo.js';

const pages = {
  '/': App,
  '/privacy': Privacy,
  '/terms': Terms,
  '/faq': Faq,
  '/press': PressKit,
};

function NotFound() {
  return <main id="main" className="privacy section">
    <p className="eyebrow">Page not found</p>
    <h1>This door does not lead anywhere.</h1>
    <p>The page you requested does not exist. Return to the official website to learn about the game or download it for Android.</p>
    <p><a className="button primary" href="/">Return to The Forgotten House</a></p>
  </main>;
}

const pathname = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '');
const Page = pages[pathname] || NotFound;
applySeo(pathname);
createRoot(document.getElementById('root')).render(<StrictMode><Page /></StrictMode>);
