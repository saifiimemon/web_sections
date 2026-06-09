import { useState, useEffect } from 'react';

// --- Types & Configuration ---
type PageName = 'HOME' | 'ABOUT' | 'WORK' | 'CONTACT';

interface PageData {
  title: string;
  subtitle: string;
  accent: string;      // CSS color for the accent
  accentGlow: string;  // Glow shadow color
}

const PAGES: Record<PageName, PageData> = {
  HOME:    { title: 'HOME',    subtitle: 'Genesis',   accent: '#22d3ee', accentGlow: 'rgba(34,211,238,0.35)' },
  ABOUT:   { title: 'ABOUT',   subtitle: 'Identity',  accent: '#ec4899', accentGlow: 'rgba(236,72,153,0.35)' },
  WORK:    { title: 'WORK',    subtitle: 'Creations', accent: '#facc15', accentGlow: 'rgba(250,204,21,0.35)' },
  CONTACT: { title: 'CONTACT', subtitle: 'Connect',   accent: '#22c55e', accentGlow: 'rgba(34,197,94,0.35)' },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageName>('HOME');
  const [displayedPage, setDisplayedPage] = useState<PageName>('HOME');
  const [phase, setPhase] = useState<'idle' | 'fade-out' | 'fade-in'>('idle');

  const navigate = (page: PageName) => {
    if (page === currentPage || phase !== 'idle') return;

    setCurrentPage(page);
    setPhase('fade-out');

    // Classic two-phase: fade out current, swap, fade in new
    setTimeout(() => {
      setDisplayedPage(page);
      setPhase('fade-in');
    }, 500);

    setTimeout(() => {
      setPhase('idle');
    }, 1100);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black font-sans text-white selection:bg-white selection:text-black">

      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full z-50 flex justify-center gap-8 md:gap-16 py-8 mix-blend-difference"
           style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: '0.25em', fontSize: '0.7rem' }}>
        {(Object.keys(PAGES) as PageName[]).map((p) => (
          <button
            key={p}
            onClick={() => navigate(p)}
            className="relative py-2 transition-all duration-300 border-none bg-transparent cursor-pointer"
            style={{
              color: currentPage === p && phase === 'idle' ? '#fff' : '#555',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              letterSpacing: '0.25em',
              fontSize: '0.7rem',
            }}
          >
            {p}
            <span
              className="absolute bottom-0 left-0 h-[2px] bg-white transition-all duration-500"
              style={{ width: currentPage === p && phase === 'idle' ? '100%' : '0%' }}
            />
          </button>
        ))}
      </nav>

      {/* Page Content with Classic Fade */}
      <div
        className="absolute inset-0 z-0 transition-all"
        style={{
          opacity: phase === 'fade-out' ? 0 : 1,
          transform: phase === 'fade-out' ? 'scale(0.97)' : phase === 'fade-in' ? 'scale(1)' : 'scale(1)',
          transition: phase === 'fade-out'
            ? 'opacity 0.5s cubic-bezier(0.4, 0, 1, 1), transform 0.5s cubic-bezier(0.4, 0, 1, 1)'
            : 'opacity 0.6s cubic-bezier(0, 0, 0.2, 1), transform 0.6s cubic-bezier(0, 0, 0.2, 1)',
        }}
      >
        <PageContent page={displayedPage} />
      </div>

      {/* Thin decorative line at bottom */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 flex items-center gap-4 opacity-20">
        <div className="w-16 h-[1px] bg-white" />
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.65rem', letterSpacing: '0.5em', textTransform: 'uppercase', color: '#888' }}>
          scroll to explore
        </span>
        <div className="w-16 h-[1px] bg-white" />
      </div>

      {/* Film Grain */}
      <div className="absolute inset-0 z-40 pointer-events-none opacity-[0.03] mix-blend-screen">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-50">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </div>
  );
}

// --- Premium Page Content ---
function PageContent({ page }: { page: PageName }) {
  const data = PAGES[page];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(t);
  }, [page]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black px-4 relative overflow-hidden">

      {/* Ambient glow behind the text */}
      <div
        className="absolute rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
        style={{
          width: '50vw',
          height: '50vw',
          maxWidth: '600px',
          maxHeight: '600px',
          background: `radial-gradient(circle, ${data.accentGlow} 0%, transparent 70%)`,
          opacity: visible ? 0.6 : 0,
        }}
      />

      {/* Subtitle */}
      <p
        className="relative z-10 uppercase transition-all duration-700"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(0.6rem, 1.2vw, 1rem)',
          letterSpacing: '0.8em',
          paddingLeft: '0.8em',
          color: 'rgba(255,255,255,0.3)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(12px)',
          transitionDelay: '0.15s',
        }}
      >
        {data.subtitle}
      </p>

      {/* Thin ornamental line */}
      <div
        className="relative z-10 my-4 bg-white/10 transition-all duration-700"
        style={{
          height: '1px',
          width: visible ? '80px' : '0px',
          transitionDelay: '0.25s',
        }}
      />

      {/* Main Title — Premium Serif Treatment */}
      <h1
        className="relative z-10 uppercase select-none text-center m-0 transition-all duration-700"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(4rem, 18vw, 20rem)',
          fontWeight: 300,
          letterSpacing: '0.05em',
          lineHeight: 0.85,
          color: data.accent,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '0.05s',
          textShadow: `0 0 60px ${data.accentGlow}, 0 0 120px ${data.accentGlow}`,
        }}
      >
        {data.title.split('').map((char, i) => (
          <span
            key={i}
            className="inline-block transition-all duration-500"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0) rotate(0deg)' : 'translateY(30px) rotate(2deg)',
              transitionDelay: `${0.1 + i * 0.05}s`,
            }}
          >
            {char}
          </span>
        ))}
      </h1>

      {/* Bottom accent line */}
      <div
        className="relative z-10 mt-6 transition-all duration-700"
        style={{
          height: '2px',
          width: visible ? '120px' : '0px',
          background: `linear-gradient(90deg, transparent, ${data.accent}, transparent)`,
          transitionDelay: '0.4s',
        }}
      />
    </div>
  );
}
