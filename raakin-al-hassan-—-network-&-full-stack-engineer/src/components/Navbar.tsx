import {useEffect, useState} from 'react';
import {Download, Menu, X} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {resolveActiveSection, resolvePublicAssetUrl} from '../utils/portfolioFilters';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const {identity, navigation} = portfolioData;
  const cvHref = resolvePublicAssetUrl(import.meta.env.BASE_URL, identity.cvAssetPath);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.replace(/^#/, ''));
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const positions = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return {id, top: rect.top, bottom: rect.bottom};
        })
        .filter((entry): entry is {id: string; top: number; bottom: number} => entry !== null);

      const nextActive = resolveActiveSection(
        positions,
        window.innerHeight,
        window.scrollY,
        document.documentElement.scrollHeight,
      );
      setActiveSection(nextActive);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate, {passive: true});
    window.addEventListener('hashchange', scheduleUpdate);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [navigation]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setActiveSection(null)}
          className="whitespace-nowrap shrink-0 text-base font-semibold tracking-tight text-[#131517] transition-colors hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] rounded"
        >
          {identity.shortBrand}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-2">
          {navigation.map((item) => {
            const sectionId = item.href.replace(/^#/, '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveSection(sectionId)}
                className={`relative whitespace-nowrap shrink-0 rounded-full px-3 py-1.5 text-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                  isActive
                    ? 'bg-fuchsia-50 font-semibold text-fuchsia-900 ring-1 ring-fuchsia-200/80'
                    : 'font-medium text-[#5F646D] hover:bg-black/[0.04] hover:text-[#131517]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={cvHref}
            download={identity.cvFilename}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#131517] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2A2D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[#131517] transition-colors hover:bg-[#F5F5F7] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-black/[0.06] bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navigation.map((item) => {
              const sectionId = item.href.replace(/^#/, '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => {
                    setActiveSection(sectionId);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm transition-colors ${
                    isActive
                      ? 'bg-fuchsia-50 font-semibold text-fuchsia-900'
                      : 'font-medium text-[#5F646D] hover:bg-[#F5F5F7] hover:text-[#131517]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-600" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <a
              href={cvHref}
              download={identity.cvFilename}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#131517] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2D32]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
