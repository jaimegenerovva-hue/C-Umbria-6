import React, { useState } from 'react';
import {
  EXTERIOR_IMAGES,
  SALON_IMAGES,
  COCINA_IMAGES,
  BANO_IMAGES,
  DORMITORIO_IMAGES,
  MAS_ESTANCIAS_IMAGES
} from '../data/propertyData';
import { GalleryImage, NavigationTab } from '../types';
import { LightboxModal } from './LightboxModal';
import { ArrowLeft, Maximize2, Compass } from 'lucide-react';

interface GalleryPageProps {
  setActiveTab: (tab: NavigationTab) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ setActiveTab }) => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [currentSectionImages, setCurrentSectionImages] = useState<GalleryImage[]>([]);

  const handleOpenSectionLightbox = (images: GalleryImage[], index = 0) => {
    setCurrentSectionImages(images);
    setSelectedImage(images[index]);
  };

  const handlePrevImage = () => {
    if (!selectedImage || currentSectionImages.length === 0) return;
    const currentIndex = currentSectionImages.findIndex((i) => i.src === selectedImage.src);
    const prevIndex = (currentIndex - 1 + currentSectionImages.length) % currentSectionImages.length;
    setSelectedImage(currentSectionImages[prevIndex]);
  };

  const handleNextImage = () => {
    if (!selectedImage || currentSectionImages.length === 0) return;
    const currentIndex = currentSectionImages.findIndex((i) => i.src === selectedImage.src);
    const nextIndex = (currentIndex + 1) % currentSectionImages.length;
    setSelectedImage(currentSectionImages[nextIndex]);
  };

  const getCurrentIndex = () => {
    if (!selectedImage || currentSectionImages.length === 0) return 0;
    return currentSectionImages.findIndex((i) => i.src === selectedImage.src);
  };

  return (
    <div id="gallery-page" className="pt-24 pb-20 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
      
      {/* Top Header & Navigation Return */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between pb-8 border-b border-[#E3CD9E]/50 gap-6">
        <div className="space-y-3">
          <button
            id="gallery-back-home-top"
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#C5A059] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a Inicio</span>
          </button>
          
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#1C1917] leading-tight">
            Galería Editorial <span className="italic font-normal text-[#C5A059]">en Formato Vertical</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#44403C] max-w-2xl font-light leading-relaxed">
            Composición rítmica e intervenciones textuales que celebran los detalles arquitectónicos, la luz andaluza y la escala monumental de Villa Villares Altos.
          </p>
        </div>

        <div className="shrink-0 text-right hidden sm:block">
          <span className="text-3xl font-serif-display text-[#C5A059]">06</span>
          <span className="text-xs uppercase tracking-widest text-[#A39B8E] block">Estancias Principales</span>
        </div>
      </div>

      {/* Editorial Vertical Gallery Grid */}
      <div className="space-y-16">
        
        {/* ESTANCIA 1: EXTERIOR — "Fachada y exteriores" */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Item 1: Facade */}
            <div className="md:col-span-7 relative group cursor-pointer" onClick={() => handleOpenSectionLightbox(EXTERIOR_IMAGES, 0)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg transition-all duration-500 group-hover:border-[#C5A059]">
                <img
                  src={EXTERIOR_IMAGES[0].src}
                  alt={EXTERIOR_IMAGES[0].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-[#FAF8F5]/90 backdrop-blur-xs p-2 text-[#1C1917] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                </div>
              </div>

              {/* Overlapping Text Label Card */}
              <div className="relative md:-mt-12 md:ml-8 z-10 bg-[#FAF8F5] border border-[#C5A059]/40 p-5 shadow-md max-w-sm">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] block">Fachada y Exteriores</span>
                <h3 className="font-serif-display text-xl text-[#1C1917]">{EXTERIOR_IMAGES[0].title}</h3>
                <p className="text-xs text-[#44403C] mt-1 font-light leading-snug">{EXTERIOR_IMAGES[0].description}</p>
              </div>
            </div>

            {/* Interspersed Editorial Quote / Text Divider Column */}
            <div className="md:col-span-5 space-y-8 flex flex-col justify-between self-stretch">
              <div className="bg-[#F3ECE2]/60 p-8 border border-[#E3CD9E]/50 space-y-4 my-auto">
                <Compass className="w-6 h-6 text-[#C5A059]" />
                <p className="font-serif-display text-2xl text-[#1C1917] italic leading-snug">
                  "La luz de la tarde penetra por las arquerías sevillanas creando matices dorados sobre el mármol."
                </p>
                <div className="w-12 h-[1px] bg-[#C5A059]"></div>
                <p className="text-[10px] uppercase tracking-widest text-[#A39B8E]">Fachada y Exteriores</p>
              </div>

              {/* Item 2: Pool */}
              <div className="relative group cursor-pointer" onClick={() => handleOpenSectionLightbox(EXTERIOR_IMAGES, 1)}>
                <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg transition-all duration-500 group-hover:border-[#C5A059]">
                  <img
                    src={EXTERIOR_IMAGES[1].src}
                    alt={EXTERIOR_IMAGES[1].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-[#FAF8F5]/90 p-2 text-[#1C1917] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                  </div>
                </div>
                <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Fachada y Exteriores</span>
                  <h3 className="font-serif-display text-lg text-[#1C1917]">{EXTERIOR_IMAGES[1].title}</h3>
                </div>
              </div>
            </div>

          </div>

          {/* Ver todas las fotos - EXTERIOR */}
          <div className="pt-2 text-left">
            <button
              id="btn-ver-todas-exterior"
              onClick={() => handleOpenSectionLightbox(EXTERIOR_IMAGES, 0)}
              className="text-[#C5A059] underline hover:text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Ver todas las fotos
            </button>
          </div>
        </div>

        {/* SECTION BREAK 1: Short Room Interstitial Heading */}
        <div className="py-6 border-y border-[#C5A059]/30 flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <h2 className="font-serif-display text-2xl text-[#1C1917]">El Gran Salón</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059]">Espacio noble con tarima y grandes ventanales</span>
        </div>

        {/* ESTANCIA 2: SALÓN — "El Gran Salón" */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Salon 1 */}
            <div className="md:col-span-5 relative group cursor-pointer md:translate-y-4" onClick={() => handleOpenSectionLightbox(SALON_IMAGES, 0)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={SALON_IMAGES[0].src}
                  alt={SALON_IMAGES[0].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative -mt-8 mx-4 z-10 bg-[#FAF8F5] p-4 border border-[#C5A059]/30 shadow-sm">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">El Gran Salón</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{SALON_IMAGES[0].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{SALON_IMAGES[0].description}</p>
              </div>
            </div>

            {/* Salon 2 */}
            <div className="md:col-span-7 relative group cursor-pointer md:-translate-y-4" onClick={() => handleOpenSectionLightbox(SALON_IMAGES, 1)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-xl group-hover:border-[#C5A059] transition-all">
                <img
                  src={SALON_IMAGES[1].src}
                  alt={SALON_IMAGES[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative -mt-10 md:-ml-8 md:mr-8 z-10 bg-[#1C1917] text-[#FAF8F5] p-6 border border-[#C5A059]/40 shadow-lg">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">El Gran Salón</span>
                <h3 className="font-serif-display text-2xl text-[#FAF8F5]">{SALON_IMAGES[1].title}</h3>
                <p className="text-xs text-[#D5C29D] font-light mt-1">{SALON_IMAGES[1].description}</p>
              </div>
            </div>

          </div>

          {/* Ver todas las fotos - SALÓN */}
          <div className="pt-2 text-left">
            <button
              id="btn-ver-todas-salon"
              onClick={() => handleOpenSectionLightbox(SALON_IMAGES, 0)}
              className="text-[#C5A059] underline hover:text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Ver todas las fotos
            </button>
          </div>
        </div>

        {/* SECTION BREAK 2: Cocina Gourmet Heading */}
        <div className="py-6 border-y border-[#C5A059]/30 flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <h2 className="font-serif-display text-2xl text-[#1C1917]">Cocina Gourmet</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059]">Isla central y office independiente</span>
        </div>

        {/* ESTANCIA 3: COCINA GOURMET (2 fotos) */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Cocina 1 */}
            <div className="md:col-span-6 relative group cursor-pointer" onClick={() => handleOpenSectionLightbox(COCINA_IMAGES, 0)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={COCINA_IMAGES[0].src}
                  alt={COCINA_IMAGES[0].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Cocina Gourmet</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{COCINA_IMAGES[0].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{COCINA_IMAGES[0].description}</p>
              </div>
            </div>

            {/* Cocina 2 */}
            <div className="md:col-span-6 relative group cursor-pointer md:translate-y-8" onClick={() => handleOpenSectionLightbox(COCINA_IMAGES, 1)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={COCINA_IMAGES[1].src}
                  alt={COCINA_IMAGES[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Cocina Gourmet</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{COCINA_IMAGES[1].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{COCINA_IMAGES[1].description}</p>
              </div>
            </div>

          </div>

          {/* Ver todas las fotos - COCINA */}
          <div className="pt-2 text-left">
            <button
              id="btn-ver-todas-cocina"
              onClick={() => handleOpenSectionLightbox(COCINA_IMAGES, 0)}
              className="text-[#C5A059] underline hover:text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Ver todas las fotos
            </button>
          </div>
        </div>

        {/* SECTION BREAK 3: Baños de Autor Heading */}
        <div className="py-6 border-y border-[#C5A059]/30 flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <h2 className="font-serif-display text-2xl text-[#1C1917]">Baños de Autor</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059]">Baños completos con acabados nobles</span>
        </div>

        {/* ESTANCIA 4: BAÑOS DE AUTOR (2 fotos) */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Baños 1 */}
            <div className="md:col-span-6 relative group cursor-pointer" onClick={() => handleOpenSectionLightbox(BANO_IMAGES, 0)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={BANO_IMAGES[0].src}
                  alt={BANO_IMAGES[0].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Baños de Autor</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{BANO_IMAGES[0].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{BANO_IMAGES[0].description}</p>
              </div>
            </div>

            {/* Baños 2 */}
            <div className="md:col-span-6 relative group cursor-pointer md:translate-y-8" onClick={() => handleOpenSectionLightbox(BANO_IMAGES, 1)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={BANO_IMAGES[1].src}
                  alt={BANO_IMAGES[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Baños de Autor</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{BANO_IMAGES[1].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{BANO_IMAGES[1].description}</p>
              </div>
            </div>

          </div>

          {/* Ver todas las fotos - BAÑOS */}
          <div className="pt-2 text-left">
            <button
              id="btn-ver-todas-banos"
              onClick={() => handleOpenSectionLightbox(BANO_IMAGES, 0)}
              className="text-[#C5A059] underline hover:text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Ver todas las fotos
            </button>
          </div>
        </div>

        {/* SECTION BREAK 4: Franja Separadora Dormitorios */}
        <div className="py-6 border-y border-[#C5A059]/30 flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <h2 className="font-serif-display text-2xl text-[#1C1917]">Estancias de Descanso</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059]">Dormitorios amplios, principal en suite con vestidor</span>
        </div>

        {/* ESTANCIA 5: DORMITORIOS (Bloque de 4 fotos) */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Dormitorio 1 */}
            <div className="md:col-span-6 relative group cursor-pointer" onClick={() => handleOpenSectionLightbox(DORMITORIO_IMAGES, 0)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={DORMITORIO_IMAGES[0].src}
                  alt={DORMITORIO_IMAGES[0].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Estancias de Descanso</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{DORMITORIO_IMAGES[0].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{DORMITORIO_IMAGES[0].description}</p>
              </div>
            </div>

            {/* Dormitorio 2 */}
            <div className="md:col-span-6 relative group cursor-pointer md:translate-y-8" onClick={() => handleOpenSectionLightbox(DORMITORIO_IMAGES, 1)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={DORMITORIO_IMAGES[1].src}
                  alt={DORMITORIO_IMAGES[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Estancias de Descanso</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{DORMITORIO_IMAGES[1].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{DORMITORIO_IMAGES[1].description}</p>
              </div>
            </div>

            {/* Dormitorio 3 */}
            <div className="md:col-span-6 relative group cursor-pointer pt-6" onClick={() => handleOpenSectionLightbox(DORMITORIO_IMAGES, 2)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={DORMITORIO_IMAGES[2].src}
                  alt={DORMITORIO_IMAGES[2].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Estancias de Descanso</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{DORMITORIO_IMAGES[2].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{DORMITORIO_IMAGES[2].description}</p>
              </div>
            </div>

            {/* Dormitorio 4 */}
            <div className="md:col-span-6 relative group cursor-pointer pt-6" onClick={() => handleOpenSectionLightbox(DORMITORIO_IMAGES, 3)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={DORMITORIO_IMAGES[3].src}
                  alt={DORMITORIO_IMAGES[3].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Estancias de Descanso</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{DORMITORIO_IMAGES[3].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{DORMITORIO_IMAGES[3].description}</p>
              </div>
            </div>

          </div>

          {/* Ver todas las fotos - DORMITORIOS */}
          <div className="pt-2 text-left">
            <button
              id="btn-ver-todas-dormitorios"
              onClick={() => handleOpenSectionLightbox(DORMITORIO_IMAGES, 0)}
              className="text-[#C5A059] underline hover:text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Ver todas las fotos
            </button>
          </div>
        </div>

        {/* SECTION BREAK 5: Interspersed Short Descriptive Text */}
        <div className="bg-[#F3ECE2]/80 p-8 sm:p-12 border border-[#E3CD9E]/60 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#C5A059]/40 pb-4 md:pb-0 md:pr-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] block">Exclusividad</span>
            <h2 className="font-serif-display text-2xl text-[#1C1917]">Más estancias</h2>
          </div>
          <div className="md:col-span-8 space-y-2 text-xs sm:text-sm text-[#44403C] font-light leading-relaxed">
            <p>
              Despacho-biblioteca, sótano y terrazas privadas concebidas para ofrecer independencia, sosiego y versatilidad residencial de alto nivel.
            </p>
          </div>
        </div>

        {/* ESTANCIA 6: MÁS ESTANCIAS (2 fotos) */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Más estancias 1 */}
            <div className="md:col-span-6 relative group cursor-pointer" onClick={() => handleOpenSectionLightbox(MAS_ESTANCIAS_IMAGES, 0)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={MAS_ESTANCIAS_IMAGES[0].src}
                  alt={MAS_ESTANCIAS_IMAGES[0].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Más estancias</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{MAS_ESTANCIAS_IMAGES[0].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{MAS_ESTANCIAS_IMAGES[0].description}</p>
              </div>
            </div>

            {/* Más estancias 2 */}
            <div className="md:col-span-6 relative group cursor-pointer md:translate-y-8" onClick={() => handleOpenSectionLightbox(MAS_ESTANCIAS_IMAGES, 1)}>
              <div className="relative overflow-hidden aspect-[3/4] bg-[#F3ECE2] border border-[#E3CD9E]/60 shadow-lg group-hover:border-[#C5A059] transition-all">
                <img
                  src={MAS_ESTANCIAS_IMAGES[1].src}
                  alt={MAS_ESTANCIAS_IMAGES[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-4 bg-[#FAF8F5] border-x border-b border-[#E3CD9E]/50">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059]">Más estancias</span>
                <h3 className="font-serif-display text-lg text-[#1C1917]">{MAS_ESTANCIAS_IMAGES[1].title}</h3>
                <p className="text-xs text-[#44403C] font-light mt-1">{MAS_ESTANCIAS_IMAGES[1].description}</p>
              </div>
            </div>

          </div>

          {/* Ver todas las fotos - MÁS ESTANCIAS */}
          <div className="pt-2 text-left">
            <button
              id="btn-ver-todas-mas-estancias"
              onClick={() => handleOpenSectionLightbox(MAS_ESTANCIAS_IMAGES, 0)}
              className="text-[#C5A059] underline hover:text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Ver todas las fotos
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Link Return to Home */}
      <div className="pt-12 text-center border-t border-[#E3CD9E]/50">
        <button
          id="gallery-back-home-bottom"
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center space-x-3 bg-[#1C1917] text-[#FAF8F5] hover:bg-[#C5A059] transition-colors px-8 py-4 text-xs uppercase tracking-[0.2em] shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a la Página Principal</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
        currentIndex={getCurrentIndex()}
        totalCount={currentSectionImages.length}
      />

    </div>
  );
};
