import { useEffect, useState } from 'react';
export default function Intro({ onFinish }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setVisible(false), reduced ? 0 : 1850);
    return () => window.clearTimeout(timer);
  }, [visible]);
  useEffect(() => { if (!visible) onFinish?.(); }, [visible, onFinish]);
  if (!visible) return null;
  return <div className="intro" role="status" aria-label="Opening portfolio">
    <button type="button" className="intro-skip" onClick={() => setVisible(false)}>Skip intro <span aria-hidden="true">↗</span></button>
    <div className="intro-content"><div className="intro-brand">IA<span>.</span></div><p className="eyebrow">SOFTWARE · COMPUTER SCIENCE · AI</p><div className="intro-title">Isuru <span>Akash.</span></div><div className="intro-track" aria-hidden="true"><i /></div><p className="intro-caption">Preparing portfolio</p></div>
    <span className="intro-corner" aria-hidden="true">01 / WELCOME</span>
  </div>;
}
