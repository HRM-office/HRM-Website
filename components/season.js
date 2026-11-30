"use client";

import { useEffect, useState } from "react";

// Festive season, checked in the visitor's own time zone so the site needs no rebuild to switch.
// Hat on the logo until the end of 2 January 2027; greeting from 1 December. Preview any time with ?season=1.
const HAT_END = new Date(2027, 0, 3);
const GREET_START = new Date(2026, 11, 1);
const KEY = "hrm-season-greeted";

const forced = () => { try { return new URLSearchParams(location.search).has("season"); } catch { return false; } };

export function useFestive() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const yes = forced() || Date.now() < HAT_END.getTime();
    setOn(yes);
    // Favicon wears the hat too, for the same dates.
    if (yes) document.querySelectorAll('link[rel~="icon"]').forEach((l) => { l.href = "/icon-festive.svg"; l.type = "image/svg+xml"; });
  }, []);
  return on;
}

// A Father Christmas cap shaped to sit on the round head of the logo mark: the fur brim hugs the top of the ring.
export const SantaHat = () => (
  <svg className="logo__hat" viewBox="0 0 40 34" aria-hidden="true">
    <path d="M6 24C8 13 16 5 28 4c4 0 6 3 4 6-3 4-3 9-1 13z" fill="#d7262e" />
    <path d="M17 9c5-4 10-5 14-4 1 2 0 4-1 5-3 1-5 5-4 10-2-5-5-9-9-11z" fill="#a8171e" opacity=".55" />
    <circle cx="33" cy="6" r="4.2" fill="#fff" />
    <path d="M3 25.5C7 20 29 19 34 24.5c1 2 .5 4.5-1.5 5.5C27 26.5 9 27 5 31c-2-1-3-3.5-2-5.5z" fill="#fff" />
  </svg>
);

export function SeasonGreeting() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const now = Date.now();
    const inSeason = forced() || (now >= GREET_START.getTime() && now < HAT_END.getTime());
    let seen = false;
    try { seen = !!sessionStorage.getItem(KEY); } catch {}
    if (!inSeason || (seen && !forced())) return;
    const t = setTimeout(() => setShow(true), 1500);
    const h = setTimeout(() => close(), 12000);
    return () => { clearTimeout(t); clearTimeout(h); };
  }, []);
  const close = () => { setShow(false); try { sessionStorage.setItem(KEY, "1"); } catch {} };
  if (!show) return null;
  return (
    <aside className="season" role="status" aria-label="Season's greetings">
      <span className="season__ico" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path d="M24 4l3.5 8.5L36 9l-3.5 8.5L41 21l-8.5 3.5L41 28l-8.5 3.5L36 40l-8.5-3.5L24 45l-3.5-8.5L12 40l3.5-8.5L7 28l8.5-3.5L7 21l8.5-3.5L12 9l8.5 3.5z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="24" cy="24" r="4" fill="currentColor" /></svg>
      </span>
      <p><b>Compliments of the season</b><span>Thank you for a wonderful year. From all of us at HRM Office, a merry Christmas and a prosperous new year.</span></p>
      <button type="button" className="season__x" onClick={close} aria-label="Close greeting">×</button>
    </aside>
  );
}
