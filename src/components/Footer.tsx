import React from 'react';
import { PROPERTY_DETAILS } from '../data/propertyData';
import { NavigationTab } from '../types';
import { Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: NavigationTab) => void;
  onContactClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onContactClick }) => {
  const handleTab = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#1C1917] text-[#FAF8F5] pt-16 pb-12 border-t border-[#C5A059]/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3A3530]">
          
          {/* Col 1: Property Identity */}
          <div className="md:col-span-5 space-y-4">
            <h3 id="footer-title" className="font-serif-display text-2xl tracking-wider text-[#FAF8F5]">
              VILLA VILLARES ALTOS
            </h3>
            <p className="text-xs text-[#C5A059] uppercase tracking-[0.25em]">
              Residencia Señorial · {PROPERTY_DETAILS.location}
            </p>
            <p className="text-xs text-[#D5C29D]/80 leading-relaxed max-w-md pt-2">
              Una propiedad exclusiva comercializada con máxima confidencialidad y rigor profesional por Comprarcasa Suhogar Sevilla.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium">Navegación</h4>
            <ul className="space-y-2 text-xs tracking-widest text-[#D5C29D]">
              <li>
                <button id="footer-link-home" onClick={() => handleTab('home')} className="hover:text-white transition-colors">
                  INICIO
                </button>
              </li>
              <li>
                <button id="footer-link-gallery" onClick={() => handleTab('gallery')} className="hover:text-white transition-colors">
                  GALERÍA
                </button>
              </li>
              <li>
                <button id="footer-link-videos" onClick={() => handleTab('videos')} className="hover:text-white transition-colors">
                  VÍDEOS
                </button>
              </li>
              <li>
                <button id="footer-link-contact" onClick={onContactClick} className="hover:text-white transition-colors">
                  CONTACTO
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Agency Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium">Agencia Exclusiva</h4>
            <p className="text-sm font-serif-display text-white">{PROPERTY_DETAILS.agencyName}</p>
            <p className="text-xs text-[#C5A059] uppercase tracking-wider">Asesora Magdalena</p>
            <div className="space-y-2 text-xs text-[#D5C29D]">
              <a href={PROPERTY_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Tel / WhatsApp: {PROPERTY_DETAILS.agencyPhone}</span>
              </a>
              <a href={`mailto:${PROPERTY_DETAILS.agencyEmail}`} className="flex items-center space-x-2 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{PROPERTY_DETAILS.agencyEmail}</span>
              </a>
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{PROPERTY_DETAILS.agencyAddress}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#A39B8E] tracking-wider">
          <p>© {new Date().getFullYear()} Villa Villares Altos · {PROPERTY_DETAILS.agencyName}. Todos los derechos reservados.</p>
          <p className="pt-2 sm:pt-0">Tomares, Sevilla · {PROPERTY_DETAILS.price}</p>
        </div>
      </div>
    </footer>
  );
};
