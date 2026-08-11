import React, { useState } from 'react';
import { PROPERTY_VIDEOS } from '../data/propertyData';
import { PropertyVideo, NavigationTab } from '../types';
import { ArrowLeft, Play, Pause, Film } from 'lucide-react';

interface VideosPageProps {
  setActiveTab: (tab: NavigationTab) => void;
}

export const VideosPage: React.FC<VideosPageProps> = ({ setActiveTab }) => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const togglePlay = (id: string) => {
    if (playingVideoId === id) {
      setPlayingVideoId(null);
    } else {
      setPlayingVideoId(id);
    }
  };

  return (
    <div id="videos-page" className="pt-24 pb-20 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
      
      {/* Top Header & Navigation Return */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between pb-8 border-b border-[#E3CD9E]/50 gap-6">
        <div className="space-y-3">
          <button
            id="videos-back-home-top"
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#C5A059] hover:text-[#1C1917] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a Inicio</span>
          </button>
          
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#1C1917] leading-tight">
            Producciones Cinematográficas <span className="italic font-normal text-[#C5A059]">en Formato Vertical</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#44403C] max-w-2xl font-light leading-relaxed">
            Dos piezas audiovisuales exclusivas diseñadas en formato vertical (3:4) para apreciar la fluidez espacial, los acabados artesanales y la atmósfera lumínica de la Villa.
          </p>
        </div>

        <div className="shrink-0 text-right hidden sm:block">
          <span className="text-3xl font-serif-display text-[#C5A059]">02</span>
          <span className="text-xs uppercase tracking-widest text-[#A39B8E] block">Videos Exclusivos</span>
        </div>
      </div>

      {/* Two Vertical Video Cards with Minimal Sober Spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
        
        {PROPERTY_VIDEOS.map((vid: PropertyVideo) => {
          const isPlaying = playingVideoId === vid.id;

          return (
            <div
              key={vid.id}
              className="bg-[#FAF8F5] border border-[#E3CD9E]/60 p-6 sm:p-8 space-y-6 shadow-sm hover:border-[#C5A059] transition-all duration-300"
            >
              {/* Category & Title Header */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">
                  <span>{vid.category}</span>
                  <span className="flex items-center space-x-1">
                    <Film className="w-3 h-3 text-[#C5A059]" />
                    <span>{vid.duration}</span>
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl text-[#1C1917]">
                  {vid.title}
                </h2>
              </div>

              {/* Vertical Portrait Video Container (3:4 aspect ratio) */}
              <div className="relative aspect-[3/4] bg-[#1C1917] overflow-hidden border border-[#C5A059]/40 shadow-lg group">
                {isPlaying ? (
                  <video
                    src={vid.videoUrl}
                    poster={vid.poster}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-[#1C1917]"
                  />
                ) : (
                  <>
                    <img
                      src={vid.poster}
                      alt={vid.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Play Overlay */}
                    <div className="absolute inset-0 bg-[#1C1917]/30 group-hover:bg-[#1C1917]/20 transition-colors flex items-center justify-center">
                      <button
                        onClick={() => togglePlay(vid.id)}
                        className="w-16 h-16 rounded-full bg-[#FAF8F5]/90 backdrop-blur-xs text-[#1C1917] border border-[#C5A059] flex items-center justify-center shadow-2xl hover:bg-[#C5A059] hover:text-white transition-all transform hover:scale-110"
                        aria-label={`Reproducir ${vid.title}`}
                      >
                        <Play className="w-6 h-6 ml-1 text-[#C5A059] group-hover:text-white" />
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 bg-[#1C1917]/85 backdrop-blur-xs p-3 border border-[#C5A059]/30 text-white">
                      <p className="text-[10px] uppercase tracking-widest text-[#C5A059]">Formato Vertical 3:4</p>
                      <p className="text-xs font-serif-display text-[#FAF8F5]">Pulse para reproducir video completo</p>
                    </div>
                  </>
                )}
              </div>

              {/* Description & Action */}
              <div className="space-y-4 pt-2">
                <p className="text-xs text-[#44403C] leading-relaxed font-light">
                  {vid.description}
                </p>

                <button
                  onClick={() => togglePlay(vid.id)}
                  className="w-full py-3 text-xs uppercase tracking-[0.2em] border border-[#C5A059] text-[#1C1917] hover:bg-[#C5A059] hover:text-white transition-colors flex items-center justify-center space-x-2"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pausar Video</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Reproducir Video Vertical</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}

      </div>

      {/* Bottom Link Return to Home */}
      <div className="pt-12 text-center border-t border-[#E3CD9E]/50">
        <button
          id="videos-back-home-bottom"
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center space-x-3 bg-[#1C1917] text-[#FAF8F5] hover:bg-[#C5A059] transition-colors px-8 py-4 text-xs uppercase tracking-[0.25em] shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a la Página Principal</span>
        </button>
      </div>

    </div>
  );
};
