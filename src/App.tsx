import React, { useState } from 'react';
import { NavigationTab } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { GalleryPage } from './components/GalleryPage';
import { VideosPage } from './components/VideosPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');

  const handleContactClick = () => {
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        const contactElem = document.getElementById('contact-section');
        if (contactElem) {
          contactElem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const contactElem = document.getElementById('contact-section');
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex flex-col font-sans-body selection:bg-[#C5A059] selection:text-white">
      
      {/* 1. HEADER */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onContactClick={handleContactClick}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage setActiveTab={setActiveTab} />
        )}

        {activeTab === 'gallery' && (
          <GalleryPage setActiveTab={setActiveTab} />
        )}

        {activeTab === 'videos' && (
          <VideosPage setActiveTab={setActiveTab} />
        )}
      </main>

      {/* 8. FOOTER */}
      <Footer
        setActiveTab={setActiveTab}
        onContactClick={handleContactClick}
      />

    </div>
  );
}
