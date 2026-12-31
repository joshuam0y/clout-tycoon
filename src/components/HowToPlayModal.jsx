import { useCallback, useEffect, useState } from 'react';
import './HowToPlayModal.css';
import {
  BRAND_DEALS_MIN_LIFETIME_CLOUT,
  BRAND_DEALS_MIN_INFLUENCERS,
  BRAND_DEALS_SOLO_MIN_INFLUENCERS,
  BRAND_DEALS_SOLO_MIN_BUILDINGS,
  BRAND_DEALS_SOLO_MIN_LIFETIME_CLOUT,
  PRESTIGE_RUN_CLOUT_MULT_PER_STEP,
  PRESTIGE_RUN_CLOUT_MULT_DEEP,
  PRESTIGE_RUN_CLOUT_DEEP_AFTER,
  PASSIVE_GLOBAL_MULT
} from '../data/gameData';

const PAGES = [
  {
    title: 'Welcome',
    body: (
      <>
        <p>
          You are running an influencer agency. Earn <strong>Clout</strong>, place talent and buildings on
          the grid, and push each run until you can <strong>Prestige</strong> for a permanent boost.
        </p>
        <p>
          <strong>Gems</strong> and <strong>Premium Shop 💎 upgrades</strong> stick around across prestiges
          (everything else in a run resets when you prestige).
        </p>
        <p>
          Made by <a href="https://joshuamoy.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#7df9ff" }}>Joshua Moy</a>
        </p>
      </>
    )
  },
  {
    title: 'Basics',
    body: (
      <>
        <ol className="how-to-steps">
          <li>
            Tap <strong>Post Content</strong> for Clout. Keep posting — it stays important all game.
          </li>
          <li>
            Use the <strong>Agency Shop</strong> (right): four tabs — post upgrades, talent, buildings, and{' '}
            <strong>staff</strong> (automation). Pick placement tools, then click an empty tile on the grid.
          </li>
          <li>
            Creators earn passive Clout. Shop talent rates show the <strong>tuned</strong> per-tile amount (includes a{' '}
            <strong>×{PASSIVE_GLOBAL_MULT} passive balance</strong> before structures; prestige, followers, reputation,
            staff, and gems still scale the HUD). <strong>Buildings multiply</strong> anyone in range (hover while placing
            to see the footprint and buff area). Several of the <strong>same structure</strong> on one creator stack
            with diminishing strength; later-era builds cost more to duplicate.
          </li>
          <li>
            <strong>Pairing bonuses:</strong> certain talent + structure combos grant an extra multiplier when the
            talent is inside that building’s buff radius (listed on shop cards). Hover a placed building to see the
            buff footprint and range drawn on the grid (no popup).
          </li>
          <li>
            <strong>Drag or swipe</strong> the map to pan. Your placements stay on the grid; only the camera moves.
          </li>
          <li>
            <strong>Space</strong> or <strong>Enter</strong> posts when no text field is focused.{' '}
            <strong>P</strong> prestiges when your run bar is full.             <strong>G</strong> opens the Premium shop.{' '}
            <strong>Esc</strong> closes the save manager when it is open, otherwise the Premium shop or a selected grid
            tool; during a brand deal, Esc declines (unless the save manager is on top).{' '}
            <strong>1</strong>–<strong>4</strong> switch Agency Shop tabs (Posts / Talent / Builds / Staff) when not typing.{' '}
            <strong>Home</strong> or the map’s <strong>Recenter</strong> button recenters the camera on the starting
            view. <strong>I</strong> toggles How to
            play (when not in a text field and no deal / Premium overlay).
          </li>
          <li>
            <strong>Saves:</strong> <strong>/</strong> (outside text fields) or <strong>Manage saves…</strong> in the
            left panel — slot cards with previews, JSON copy/paste or file import, confirm before load.{' '}
            <strong>Esc</strong> closes the save manager.
          </li>
        </ol>
      </>
    )
  },
  {
    title: 'Economy',
    body: (
      <>
        <ul className="how-to-list">
          <li>
            <strong>Clout</strong> buys upgrades, hires, and builds. Duplicate purchases of the same item cost
            more each time.
          </li>
          <li>
            <strong>Followers</strong> grow from your roster (and sometimes posts). They speed Clout a bit and
            discount hire/build prices.
          </li>
          <li>
            <strong>Reputation</strong> nudges how fast you earn. It moves when you accept{' '}
            <strong>brand deals</strong> (some add rep, risky ones subtract). In the <strong>Premium Shop → Boosts</strong>{' '}
            tab you can also <strong>hype-trade</strong> rep for followers (no gems). Prestige still resets rep for the
            new run.
          </li>
          <li>
            The <strong>full talent and build lists</strong> are always in the shop — no era gates; you’re only
            limited by Clout and scaling duplicate prices.
          </li>
        </ul>
      </>
    )
  },
  {
    title: 'Brand deals',
    body: (
      <>
        <p>
          Sometimes a <strong>brand deal</strong> pops up. Payouts are a <strong>percentage of your current
          Clout and follower banks</strong> (and scale up with lifetime Clout). Big paydays often cost many
          <strong>reputation points</strong> — spam risky deals and you can land in{' '}
          <strong>bad rep</strong>, which hurts income until you recover. <strong>Enter</strong> accepts (when the deal
          allows it); <strong>Esc</strong> declines.
        </p>
        <p>
          The game rotates a <strong>weekly sponsor meta</strong> (UTC): certain contract flavors spawn more often
          that week. <strong>Brand Scouts</strong> (staff hire) stack extra weight on those favored deals.
        </p>
        <p>
          Deals stay hidden until you have at least{' '}
          <strong>{BRAND_DEALS_MIN_LIFETIME_CLOUT.toLocaleString()} lifetime Clout</strong> <em>and</em> either{' '}
          <strong>{BRAND_DEALS_MIN_INFLUENCERS} influencers</strong> on the roster, or a solo path:{' '}
          <strong>{BRAND_DEALS_SOLO_MIN_INFLUENCERS} influencer</strong>,{' '}
          <strong>{BRAND_DEALS_SOLO_MIN_BUILDINGS} building</strong>, and{' '}
          <strong>{BRAND_DEALS_SOLO_MIN_LIFETIME_CLOUT.toLocaleString()} lifetime Clout</strong>.
        </p>
      </>
    )
  },
  {
    title: 'Progression',
    body: (
      <>
        <p>
          <strong>Post upgrades</strong> are a single list <strong>weakest → strongest</strong> (cheaper rows are
          always weaker than the one below). Early tiers add flat Clout; later tiers multiply your whole post. They
          reset when you prestige.
        </p>
        <p>
          When your <strong>this-run Clout</strong> bar fills, you can prestige: <strong>everything in the run</strong>{' '}
          resets (Clout, roster, buildings, post upgrades, reputation for that run, etc.).{' '}
          <strong>Gems</strong> and <strong>Premium Shop 💎 upgrades</strong> persist; lifetime Clout and achievements
          stay too. The top bar shows <strong>catalog era</strong> (1–4): deeper rows in the shop (talent, builds, some
          posts, and rarer brand deals) need more prestiges — the left panel era name is the matching cosmetic theme.
          Each prestige multiplies the <strong>next</strong> run’s bar by about <strong>{PRESTIGE_RUN_CLOUT_MULT_PER_STEP}×</strong>{' '}
          until you have completed <strong>{PRESTIGE_RUN_CLOUT_DEEP_AFTER}</strong> prestiges; after that the step
          jumps to <strong>{PRESTIGE_RUN_CLOUT_MULT_DEEP}×</strong> (very late runs hit a numeric cap).
        </p>
        <p>
          <strong>Frenzy events</strong> can fire after a cooldown: <strong>Viral frenzy</strong> boosts post
          Clout, or <strong>Feed surge</strong> boosts passive — watch the banner in the left column.
        </p>
      </>
    )
  },
  {
    title: 'Premium Shop',
    body: (
      <p>
        Spend <strong>gems</strong> (prestige, trophies, <strong>Daily</strong> tab streak) on permanent stacks,{' '}
        <strong>Spotlight rush</strong>, <strong>PR polish</strong> (+rep), <strong>Clout Surge</strong>, viral drops,
        and press injections (scroll within <strong>Boosts</strong> / <strong>Drops</strong>). <strong>Hype trade</strong>{' '}
        spends rep for followers — no gems. Fully playable without top-ups; test packs are free here.
      </p>
    )
  },
  {
    title: 'Saves & staff',
    body: (
      <>
        <p>
          <strong>Staff</strong> (shop tab) spends Clout like other hires: interns drip a little scheduled posting (much
          weaker than tapping Post Content; no viral frenzy; doesn’t add to <strong>manual posts</strong>), agents wait a
          moment then sign deals that keep rep above a floor, executive producers
          boost passive (compounding but softer than before), and brand scouts nudge the <strong>weekly sponsor meta</strong>{' '}
          — each extra copy of the same role costs more on an accelerating curve.
        </p>
        <p>
          In <strong>Your agency</strong> (left panel): name a <strong>profile</strong> and save — the game will{' '}
          <strong>keep backing that slot up</strong> every few seconds in this browser (plus the usual live autosave).
          Load a profile to continue; <strong>Stop auto-backup</strong> pauses named-slot updates without deleting the
          profile. <strong>Reset session</strong> clears the current autosave and sound preference; named lists stay
          until you delete them. <strong>Sound</strong>: posts, Clout purchases, gem spends, brand deals, prestige, and
          achievements (toggle in Your agency).
        </p>
      </>
    )
  }
];

export const HowToPlayModal = ({ onClose }) => {
  const [page, setPage] = useState(0);
  const last = PAGES.length - 1;

  const goNext = useCallback(() => {
    setPage(p => Math.min(last, p + 1));
  }, [last]);

  const goBack = useCallback(() => {
    setPage(p => Math.max(0, p - 1));
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, goNext, goBack]);

  const step = PAGES[page];

  return (
    <div
      className="how-to-overlay"
      role="dialog"
      aria-labelledby="how-to-title"
      aria-modal="true"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="how-to-panel panel" role="document" onClick={e => e.stopPropagation()}>
        <div className="how-to-header">
          <h2 id="how-to-title">How to play</h2>
          <button type="button" className="how-to-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <p className="how-to-progress" aria-live="polite">
          Step {page + 1} of {PAGES.length}: {step.title}
        </p>

        <div className="how-to-page" key={page}>
          <h3 className="how-to-page-title">{step.title}</h3>
          <div className="how-to-page-body">{step.body}</div>
        </div>

        <div className="how-to-dots" aria-hidden>
          {PAGES.map((_, i) => (
            <span key={i} className={`how-to-dot ${i === page ? 'active' : ''}`} />
          ))}
        </div>

        <div className="how-to-nav">
          <button type="button" className="how-to-nav-btn" onClick={goBack} disabled={page === 0}>
            Back
          </button>
          {page < last ? (
            <button type="button" className="how-to-nav-btn primary" onClick={goNext}>
              Next
            </button>
          ) : (
            <button type="button" className="how-to-nav-btn primary" onClick={onClose}>
              Start playing
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
