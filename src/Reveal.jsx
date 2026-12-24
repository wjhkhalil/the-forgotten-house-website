import { useState } from 'react';

export default function Reveal({ children, className = '' }) {
  const [visible, setVisible] = useState(false);
  const observe = (node) => { if (!node || node.dataset.observed) return; node.dataset.observed = '1'; new IntersectionObserver(([entry], observer) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.12 }).observe(node); };
  return <div ref={observe} className={`reveal ${visible ? 'visible' : ''} ${className}`}>{children}</div>;
}
