import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sparkles, Navigation } from 'lucide-react';
import { RAJU_DATA } from '../data/restaurantData';
import { RajuGupshupLogo } from './RajuGupshupLogo';

interface HeaderProps {
  onReducedMotionToggle: () => void;
  reducedMotion: boolean;
  trayCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  onReducedMotionToggle,
  reducedMotion,
  trayCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver to highlight currently active section
  useEffect(() => {
    const sections = ['hero-scene', 'menu', 'gupshup', 'our-story', 'find-us'];
    const observers: IntersectionObserver[] = [];

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach(o => o.disconnect());
    };
  }, []);

  // Scroll listener for smooth hide/show on down/up scroll without flicker
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show at the top or during hero sequence
      if (currentScrollY < 120) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > lastScrollY.current + 10) {
        // Scrolling down
        if (!mobileMenuOpen) setIsHeaderVisible(false);
      } else if (currentScrollY < lastScrollY.current - 10) {
        // Scrolling up
        setIsHeaderVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Lock body scroll and trap focus when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const closeMobileMenu = (targetId?: string) => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Menu', href: '#menu', id: 'menu' },
    { label: 'Gupshup', href: '#gupshup', id: 'gupshup' },
    { label: 'Our Story', href: '#our-story', id: 'our-story' },
    { label: 'Find Us', href: '#find-us', id: 'find-us' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-transform duration-200 ease-out bg-[#265121]/95 backdrop-blur-md border-b border-[#FDCC6E]/15 ${
          isHeaderVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-18 sm:h-20 flex items-center justify-between">
          
          {/* Brand Logo (Official Raju Gupshup Logo) */}
          <a
            href="#hero-scene"
            className="flex items-center gap-3 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FDCC6E] rounded-xl p-1"
          >
            <RajuGupshupLogo className="h-10 sm:h-11 w-auto rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200" />
            <div className="flex flex-col">
              <span className="font-display font-black text-xl sm:text-2xl tracking-tight text-[#FDCC6E] leading-none group-hover:text-white transition-colors">
                {RAJU_DATA.name}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#FDF9F0]/80 mt-1">
                {RAJU_DATA.locationArea}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold tracking-wide text-[#FDCC6E]/90">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`transition-all py-1 border-b-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#FDCC6E] ${
                    isActive
                      ? 'text-white border-[#FDCC6E]'
                      : 'border-transparent hover:text-white hover:border-[#FDCC6E]/40'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions: Consistent Motion Toggle & View Menu CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onReducedMotionToggle}
              className="px-3.5 py-1.5 rounded-full border border-[#FDCC6E]/30 text-xs font-semibold text-[#FDCC6E] hover:border-[#FDCC6E] hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FDCC6E]"
              aria-label="Toggle motion preference"
            >
              <span>{reducedMotion ? "Motion: Off" : "Motion: On"}</span>
            </button>

            <a
              href="#menu"
              className="px-5 py-2.5 rounded-full bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-xs sm:text-sm shadow-md hover:bg-white transition-all cursor-pointer flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <span>View Menu</span>
              {trayCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#265121] text-[#FDCC6E] text-xs flex items-center justify-center font-bold">
                  {trayCount}
                </span>
              )}
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onReducedMotionToggle}
              className="px-2.5 py-1 rounded-full border border-[#FDCC6E]/30 text-[11px] font-semibold text-[#FDCC6E]"
              aria-label="Toggle motion"
            >
              {reducedMotion ? "Motion: Off" : "Motion: On"}
            </button>

            <button
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2 text-[#FDCC6E] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#FDCC6E] rounded-lg cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Accessible Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          ref={mobileNavRef}
          className="fixed inset-0 z-50 bg-[#265121] text-[#FDCC6E] flex flex-col justify-between p-6 sm:p-8 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div className="flex items-center justify-between pb-6 border-b border-[#FDCC6E]/20">
            <div className="flex items-center gap-3">
              <RajuGupshupLogo className="w-11 h-11 rounded-xl shadow-md" />
              <div>
                <span className="font-display font-black text-2xl text-[#FDCC6E] block leading-none">
                  {RAJU_DATA.name}
                </span>
                <span className="text-xs text-[#FDCC6E]/70 mt-1 block">
                  {RAJU_DATA.locationArea}
                </span>
              </div>
            </div>
            <button
              onClick={() => closeMobileMenu()}
              className="p-2 text-[#FDCC6E] hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FDCC6E]"
              aria-label="Close menu"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 my-auto text-xl font-display font-bold">
            {navLinks.map(link => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => closeMobileMenu(link.id)}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-[#FDCC6E]/20 space-y-3">
            <a
              href="#menu"
              onClick={() => closeMobileMenu('menu')}
              className="w-full py-3 rounded-full bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-center block"
            >
              View Menu
            </a>
            <button
              onClick={() => {
                onReducedMotionToggle();
                closeMobileMenu();
              }}
              className="w-full py-2.5 rounded-full border border-[#FDCC6E]/40 text-center text-xs font-semibold text-[#FDCC6E]"
            >
              {reducedMotion ? "Enable Motion" : "Reduce Motion"}
            </button>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Action Bar (Appears only after passing the hero scene) */}
      <div className="md:hidden fixed bottom-4 inset-x-4 z-40 flex items-center gap-3 bg-[#4D3726]/95 backdrop-blur-md p-2 rounded-2xl border border-[#FDCC6E]/30 shadow-2xl">
        <a
          href="#menu"
          className="flex-1 py-2.5 rounded-xl bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-xs text-center flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Menu</span>
          {trayCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#265121] text-[#FDCC6E] text-[10px] flex items-center justify-center font-bold">
              {trayCount}
            </span>
          )}
        </a>

        <a
          href="#find-us"
          className="flex-1 py-2.5 rounded-xl bg-white/10 text-[#FDCC6E] font-display font-bold text-xs text-center flex items-center justify-center gap-1.5 hover:bg-white/20"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Directions</span>
        </a>
      </div>
    </>
  );
};
