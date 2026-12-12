'use client';
import { useState } from 'react';

const tourText = 'Welcome to Trade with Joreem. We provide trading education and mentorship for Forex, crypto, stocks and indices. Visit Courses to see the topics, Mentorship to ask about learning support, or Contact to reach Joreem. Trading involves significant risk. This site provides education only, not financial advice.';

export function SiteTools() {
  const [speaking, setSpeaking] = useState(false);
  function toggleTour() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(tourText);
    utterance.lang = 'en-KE';
    utterance.rate = 0.95;
    utterance.pitch = 1.1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '256756434145';
  const message = encodeURIComponent('Hi Joreem, I would like to learn more about your trading courses.');
  return <>
    <a className="site-float site-whatsapp" href={`https://wa.me/${number}?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Contact Joreem on WhatsApp">WA</a>
    <button className="site-float site-tour" type="button" onClick={toggleTour} aria-pressed={speaking} aria-label={speaking ? 'Stop website voice tour' : 'Listen to website voice tour'}>{speaking ? 'Stop' : 'Tour'}</button>
  </>;
}
