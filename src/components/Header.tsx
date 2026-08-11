import React, { useState, useEffect } from 'react';
import { NavigationTab } from '../types';
import { PROPERTY_DETAILS } from '../data/propertyData';
import { Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onContactClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (tab: NavigationTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactNav = () => {
    onContactClick();
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E3CD9E]/30 py-2.5 shadow-xs'
          : 'bg-gradient-to-b from-[#FAF8F5]/90 via-[#FAF8F5]/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left: Suhogar Logo Image */}
        <button
          id="header-logo-btn"
          onClick={() => handleNav('home')}
          className="text-left group focus:outline-none flex items-center py-1"
          aria-label="Comprarcasa Suhogar Sevilla"
        >
          <img
            src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786438359/suhogar_rrhk0g.png"
            alt="Comprarcasa Suhogar Sevilla"
            className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-opacity group-hover:opacity-90"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
          <button
            id="nav-link-home"
            onClick={() => handleNav('home')}
            className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 py-1 border-b ${
              activeTab === 'home'
                ? 'border-[#C5A059] text-[#1C1917] font-medium'
                : 'border-transparent text-[#44403C]/80 hover:text-[#C5A059]'
            }`}
          >
            INICIO
          </button>

          <button
            id="nav-link-gallery"
            onClick={() => handleNav('gallery')}
            className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 py-1 border-b ${
              activeTab === 'gallery'
                ? 'border-[#C5A059] text-[#1C1917] font-medium'
                : 'border-transparent text-[#44403C]/80 hover:text-[#C5A059]'
            }`}
          >
            GALERÍA
          </button>

          <button
            id="nav-link-videos"
            onClick={() => handleNav('videos')}
            className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 py-1 border-b ${
              activeTab === 'videos'
                ? 'border-[#C5A059] text-[#1C1917] font-medium'
                : 'border-transparent text-[#44403C]/80 hover:text-[#C5A059]'
            }`}
          >
            VÍDEOS
          </button>

          <button
            id="nav-link-contact"
            onClick={handleContactNav}
            className="text-xs uppercase tracking-[0.2em] transition-all duration-300 py-1 border-b border-transparent text-[#44403C]/80 hover:text-[#C5A059]"
          >
            CONTACTO
          </button>

          <a
            id="nav-phone-direct"
            href={PROPERTY_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs tracking-widest text-[#1C1917] bg-[#F3ECE2] hover:bg-[#C5A059] hover:text-white transition-all px-4 py-2 border border-[#C5A059]/40 group"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059] group-hover:text-white" />
            <span>Magdalena: {PROPERTY_DETAILS.agencyPhone}</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#1C1917] p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden bg-[#FAF8F5] border-b border-[#E3CD9E]/40 px-6 py-6 space-y-4 shadow-lg animate-fadeIn">
          <button
            id="mobile-nav-home"
            onClick={() => handleNav('home')}
            className={`block w-full text-left text-sm uppercase tracking-[0.25em] py-2 border-l-2 pl-3 ${
              activeTab === 'home'
                ? 'border-[#C5A059] text-[#C5A059] font-medium bg-[#F3ECE2]/50'
                : 'border-transparent text-[#44403C]'
            }`}
          >
            INICIO
          </button>

          <button
            id="mobile-nav-gallery"
            onClick={() => handleNav('gallery')}
            className={`block w-full text-left text-sm uppercase tracking-[0.25em] py-2 border-l-2 pl-3 ${
              activeTab === 'gallery'
                ? 'border-[#C5A059] text-[#C5A059] font-medium bg-[#F3ECE2]/50'
                : 'border-transparent text-[#44403C]'
            }`}
          >
            GALERÍA
          </button>

          <button
            id="mobile-nav-videos"
            onClick={() => handleNav('videos')}
            className={`block w-full text-left text-sm uppercase tracking-[0.25em] py-2 border-l-2 pl-3 ${
              activeTab === 'videos'
                ? 'border-[#C5A059] text-[#C5A059] font-medium bg-[#F3ECE2]/50'
                : 'border-transparent text-[#44403C]'
            }`}
          >
            VÍDEOS
          </button>

          <button
            id="mobile-nav-contact"
            onClick={handleContactNav}
            className="block w-full text-left text-sm uppercase tracking-[0.25em] py-2 border-l-2 border-transparent pl-3 text-[#44403C]"
          >
            CONTACTO
          </button>

          <div className="pt-2 border-t border-[#E3CD9E]/30">
            <a
              id="mobile-phone-link"
              href={`tel:${PROPERTY_DETAILS.agencyPhoneRaw}`}
              className="flex items-center justify-center space-x-2 w-full py-3 text-xs uppercase tracking-widest text-white bg-[#C5A059]"
            >
              <Phone className="w-4 h-4" />
              <span>Llamar: {PROPERTY_DETAILS.agencyPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
