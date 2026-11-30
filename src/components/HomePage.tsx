import React, { useState, useEffect, useRef } from 'react';
import { PROPERTY_DETAILS, KEY_FEATURES } from '../data/propertyData';
import { NavigationTab, ContactFormData } from '../types';
import { Phone, Mail, MapPin, ArrowRight, Check, Send } from 'lucide-react';
import facadeImg from '../assets/images/villa_facade_1786437596870.jpg';
import poolImg from '../assets/images/villa_pool_1786437608963.jpg';
import EntornoMapa from './EntornoMapa';

const CALC_HTML = `<!-- Calculadora de hipoteca — Comprarcasa Suhogar Sevilla -->
<div class="calc-hipoteca">
  <style>
    .calc-hipoteca { --oro:#C9A227; --tinta:#2b2b2b; --crema:#F5F0E6; font-family:'Inter',system-ui,sans-serif; max-width:760px; margin:0 auto; background:var(--crema); border:1px solid rgba(0,0,0,0.08); border-radius:24px; padding:40px; color:var(--tinta); box-shadow:0 30px 60px -25px rgba(0,0,0,0.25); }
    .calc-hipoteca h3 { font-family:'Playfair Display',Georgia,serif; font-weight:600; font-size:26px; margin:0 0 4px; }
    .calc-sub { font-size:13px; color:#8a7f6a; letter-spacing:0.05em; margin-bottom:28px; }
    .calc-row { margin-bottom:22px; }
    .calc-row label { display:flex; justify-content:space-between; align-items:baseline; font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#8a7f6a; margin-bottom:8px; }
    .calc-row .val { font-family:'Playfair Display',Georgia,serif; font-size:18px; color:var(--tinta); }
    .calc-row input[type=range] { width:100%; accent-color:var(--oro); height:4px; }
    .calc-row input[type=number] { width:100%; padding:12px 14px; border:1px solid rgba(0,0,0,0.15); border-radius:12px; font-size:16px; font-family:inherit; background:#fff; box-sizing:border-box; }
    .calc-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
    .calc-result { margin-top:30px; padding-top:26px; border-top:1px solid rgba(0,0,0,0.1); }
    .calc-cuota { text-align:center; margin-bottom:24px; }
    .calc-cuota .lbl { font-size:12px; text-transform:uppercase; letter-spacing:0.12em; color:#8a7f6a; font-weight:700; }
    .calc-cuota .num { font-family:'Playfair Display',Georgia,serif; font-size:46px; color:var(--tinta); line-height:1.1; margin-top:4px; }
    .calc-cuota .num span { color:var(--oro); }
    .calc-breakdown { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
    .calc-card { background:#fff; border:1px solid rgba(0,0,0,0.08); border-radius:14px; padding:16px 18px; }
    .calc-card .k { font-size:11px; text-transform:uppercase; letter-spacing:0.08em; color:#8a7f6a; font-weight:700; }
    .calc-card .v { font-family:'Playfair Display',Georgia,serif; font-size:22px; margin-top:4px; }
    .calc-nota { font-size:11px; color:#a99; margin-top:20px; line-height:1.5; }
    @media(max-width:560px){ .calc-grid,.calc-breakdown{grid-template-columns:1fr;} .calc-hipoteca{padding:28px 22px;} }
  </style>

  <h3>Calcula tu hipoteca</h3>
  <div class="calc-sub">Estimación orientativa · gastos de compra según normativa de Andalucía</div>

  <div class="calc-row">
    <label>Precio de la vivienda <span class="val" id="v-precio">0 €</span></label>
    <input type="range" id="precio" min="0" max="2000000" step="5000" value="0">
  </div>

  <div class="calc-grid">
    <div class="calc-row">
      <label>Entrada aportada <span class="val" id="v-entrada">0 €</span></label>
      <input type="range" id="entrada" min="0" max="2000000" step="5000" value="0">
    </div>
    <div class="calc-row">
      <label>Plazo <span class="val" id="v-plazo">0 años</span></label>
      <input type="range" id="plazo" min="0" max="40" step="1" value="0">
    </div>
  </div>

  <div class="calc-grid">
    <div class="calc-row">
      <label for="interes">Interés anual (%)</label>
      <input type="number" id="interes" min="0" max="10" step="0.01" value="2.9">
    </div>
    <div class="calc-row">
      <label>&nbsp;</label>
      <div style="font-size:12px;color:#8a7f6a;padding-top:12px;">Valor de referencia 2026: ~2,9%</div>
    </div>
  </div>

  <div class="calc-result">
    <div class="calc-cuota">
      <div class="lbl">Cuota mensual estimada</div>
      <div class="num" id="r-cuota"><span>0 €</span></div>
    </div>
    <div class="calc-breakdown">
      <div class="calc-card"><div class="k">Importe a financiar</div><div class="v" id="r-financiar">0 €</div></div>
      <div class="calc-card"><div class="k">Gastos de compra (ITP 7% + 1.993 €)</div><div class="v" id="r-gastos">0 €</div></div>
      <div class="calc-card"><div class="k">Ahorro total necesario</div><div class="v" id="r-ahorro">0 €</div></div>
      <div class="calc-card"><div class="k">Intereses totales</div><div class="v" id="r-intereses">0 €</div></div>
    </div>
    <div class="calc-nota">Cálculo orientativo, no vinculante. Los gastos de compra aplican el Impuesto de Transmisiones Patrimoniales de Andalucía (7%) más 1.993 € de gastos fijos estimados. El interés es editable; el valor por defecto es una referencia de mercado de 2026. Consulta condiciones reales con tu entidad y con tu asesor.</div>
  </div>

  <script>
    (function(){
      const $ = id => document.getElementById(id);
      const eur = n => (isFinite(n)?Math.round(n):0).toLocaleString('es-ES') + ' €';
      function calc(){
        const precio = +$('precio').value;
        const entrada = Math.min(+$('entrada').value, precio);
        const plazo = +$('plazo').value;
        const iAnual = +$('interes').value / 100;
        
        $('v-precio').textContent = eur(precio);
        $('v-entrada').textContent = eur(entrada);
        $('v-plazo').textContent = plazo + ' años';

        const financiar = Math.max(0, precio - entrada);
        const gastos = precio > 0 ? (precio * 0.07 + 1993) : 0;
        const ahorro = entrada + gastos;
        
        let cuota = 0;
        let intereses = 0;

        if (financiar > 0 && plazo > 0) {
          const n = plazo * 12;
          const iMes = iAnual / 12;
          if (iMes > 0) {
            cuota = financiar * (iMes * Math.pow(1 + iMes, n)) / (Math.pow(1 + iMes, n) - 1);
          } else {
            cuota = financiar / n;
          }
          intereses = (cuota * n) - financiar;
        }

        $('r-cuota').innerHTML = '<span>' + eur(cuota) + '</span>';
        $('r-financiar').textContent = eur(financiar);
        $('r-gastos').textContent = eur(gastos);
        $('r-ahorro').textContent = eur(ahorro);
        $('r-intereses').textContent = eur(intereses);
      }

      ['precio','entrada','plazo','interes'].forEach(id => {
        const el = $(id);
        if(el) {
          el.addEventListener('input', calc);
          el.addEventListener('change', calc);
        }
      });
      calc();
    })();
  </script>
</div>`;

interface HomePageProps {
  setActiveTab: (tab: NavigationTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setActiveTab }) => {
  const calcRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (calcRef.current) {
      calcRef.current.innerHTML = CALC_HTML;

      const scripts = Array.from(calcRef.current.querySelectorAll('script'));
      scripts.forEach(oldScript => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach(attr => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode?.replaceChild(newScript, oldScript);
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <div id="home-page" className="pt-24 pb-16 space-y-24 sm:space-y-32">
      
      {/* 1. HERO SECTION (Editorial Architecture Magazine Cover Style with 4-Photo Overlapping Collage) */}
      <section id="hero-section" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Subtitle */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-3 border-b border-[#C5A059] pb-2">
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                Residencia Exclusiva en Tomares
              </span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-[#1C1917] leading-[1.08] tracking-tight">
              Un chalet <span className="italic font-normal text-[#C5A059]">señorial</span> en el corazón de Villares Altos.
            </h1>

            <p className="text-sm sm:text-base text-[#44403C] font-sans-body leading-relaxed max-w-xl font-light">
              {PROPERTY_DETAILS.heroTagline}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="hero-gallery-btn"
                onClick={() => {
                  setActiveTab('gallery');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex items-center justify-center space-x-3 bg-[#1C1917] text-[#FAF8F5] px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#C5A059] transition-all duration-300 shadow-sm"
              >
                <span>Descubrir La Galería</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:text-white transition-transform group-hover:translate-x-1" />
              </button>

              <a
                id="hero-contact-btn"
                href="#contact-section"
                className="flex items-center justify-center space-x-2 border border-[#C5A059] text-[#1C1917] px-6 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#F3ECE2] transition-colors"
              >
                <span>Solicitar Visita</span>
              </a>
            </div>

            {/* Direct Contact Phone & WhatsApp Bar */}
            <div className="pt-2 flex items-center space-x-4 border-t border-[#E3CD9E]/40 text-xs">
              <span className="text-[10px] uppercase tracking-widest text-[#A39B8E]">Asesora Directa:</span>
              <a
                href={PROPERTY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1C1917] hover:text-[#C5A059] underline decoration-[#C5A059]"
              >
                Magdalena · {PROPERTY_DETAILS.agencyPhone} (WhatsApp)
              </a>
            </div>
          </div>

          {/* Right Column: Editorial 4-Photo 3:4 Portrait Overlapping Collage */}
          <div className="lg:col-span-7 relative pt-4 lg:pt-0">
            <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[680px] max-w-2xl mx-auto">
              
              {/* Decorative architectural frame element behind */}
              <div className="absolute inset-1 border border-[#C5A059]/30 rounded-xs -z-10 translate-x-2 translate-y-2 hidden sm:block"></div>

              {/* Photo 1: PISCINA (Top-Left) */}
              <div className="absolute top-0 left-0 w-[50%] sm:w-[48%] aspect-[3/4] z-20 shadow-2xl border-[4px] sm:border-[6px] border-[#FAF8F5] overflow-hidden group transition-all duration-500 hover:z-40 hover:scale-[1.03]">
                <img
                  src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PISCINA_wrol1t.jpg"
                  alt="Piscina Villa Villares Altos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/40 to-transparent p-3 text-white">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">01 · Piscina</p>
                  <p className="font-serif-display text-xs text-[#FAF8F5] truncate">Jardín & Lámina de Agua</p>
                </div>
              </div>

              {/* Photo 2: TERRAZA_PATIO_2 (Top-Right, offset) */}
              <div className="absolute top-8 right-0 w-[52%] sm:w-[49%] aspect-[3/4] z-10 shadow-xl border-[4px] sm:border-[6px] border-[#FAF8F5] overflow-hidden group transition-all duration-500 hover:z-40 hover:scale-[1.03]">
                <img
                  src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/TERRAZA_PATIO_2_tegjkf.jpg"
                  alt="Terraza Patio Villa Villares Altos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/40 to-transparent p-3 text-white">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">02 · Porche</p>
                  <p className="font-serif-display text-xs text-[#FAF8F5] truncate">Terraza & Patio Andaluz</p>
                </div>
              </div>

              {/* Photo 3: ENTRADA_DESDE_FUERA (Bottom-Left, overlapping) */}
              <div className="absolute bottom-0 left-[6%] w-[48%] sm:w-[45%] aspect-[3/4] z-30 shadow-2xl border-[4px] sm:border-[6px] border-[#FAF8F5] overflow-hidden group transition-all duration-500 hover:z-40 hover:scale-[1.03]">
                <img
                  src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/ENTRADA_DESDE_FUERA_hvq0sf.jpg"
                  alt="Entrada Exterior Villa Villares Altos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/40 to-transparent p-3 text-white">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">03 · Acceso</p>
                  <p className="font-serif-display text-xs text-[#FAF8F5] truncate">Entrada Principal</p>
                </div>
              </div>

              {/* Photo 4: BAÑO_4.1 (Bottom-Right, overlapping) */}
              <div className="absolute bottom-6 right-[4%] w-[46%] sm:w-[43%] aspect-[3/4] z-20 shadow-xl border-[4px] sm:border-[6px] border-[#FAF8F5] overflow-hidden group transition-all duration-500 hover:z-40 hover:scale-[1.03]">
                <img
                  src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436617/BA%C3%91O_4.1_dlih3m.jpg"
                  alt="Baño de Mármol Villa Villares Altos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/40 to-transparent p-3 text-white">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">04 · Baño Noble</p>
                  <p className="font-serif-display text-xs text-[#FAF8F5] truncate">Acabados en Mármol</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. KEY FEATURES SECTION (Stately Staggered Shelves Frieze Layout on Elegant Black Background with Gold Filigrees) */}
      <section id="key-features" className="bg-[#0C0B0A] py-20 sm:py-28 border-y border-[#C5A059]/40 relative overflow-hidden">
        
        {/* Subtle radial ambient gold glow behind center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C5A059]/10 via-transparent to-transparent pointer-events-none"></div>

        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10 space-y-12 sm:space-y-16">
          
          {/* Header & Central Filigree */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#C5A059] font-medium">
              Especificaciones Clave
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-[#FAF8F5] tracking-tight">
              La propiedad en cuatro datos fundamentales
            </h2>
            
            {/* Ornamental Gold Filigree Separator Header */}
            <div className="pt-2 flex justify-center items-center">
              <svg className="w-56 sm:w-72 h-6 text-[#C5A059] opacity-90" viewBox="0 0 280 24" fill="none" stroke="currentColor">
                <path d="M0 12h90M190 12h90" strokeWidth="0.75" strokeDasharray="3 3" />
                <path d="M90 12c8-6 16-6 24 0s16 6 24 0" strokeWidth="1" />
                <path d="M140 4l5 8-5 8-5-8 5-8z" fill="#C5A059" stroke="none" />
                <circle cx="110" cy="12" r="2" fill="#C5A059" />
                <circle cx="170" cy="12" r="2" fill="#C5A059" />
              </svg>
            </div>
          </div>

          {/* Staggered Shelves / Ledges Frieze Composition */}
          <div className="relative pt-4 pb-8 lg:pb-16">
            
            {/* Background connecting ornamental filigree line across columns (hidden on mobile) */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 -z-0 pointer-events-none px-12">
              <svg className="w-full h-12 text-[#C5A059]/25" viewBox="0 0 1200 40" fill="none" stroke="currentColor">
                <path d="M0 20 Q 300 5 600 20 T 1200 20" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="300" cy="13" r="3" fill="#C5A059" opacity="0.6" />
                <circle cx="600" cy="20" r="4" fill="#C5A059" opacity="0.8" />
                <circle cx="900" cy="13" r="3" fill="#C5A059" opacity="0.6" />
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative z-10">
              
              {/* Shelf 1: Dormitorios (Standard Height) */}
              <div className="lg:translate-y-0 transition-transform duration-500">
                <div className="relative bg-gradient-to-b from-[#1C1814] via-[#151210] to-[#0E0D0C] border-x border-b border-[#C5A059]/35 rounded-b-sm p-6 sm:p-8 space-y-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] hover:border-[#C5A059]/70 group transition-all duration-300">
                  {/* The Shelf / Ledge Top Rail */}
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#9E7D3B] via-[#E3CD9E] to-[#9E7D3B] shadow-[0_2px_8px_rgba(197,160,89,0.5)]"></div>
                  
                  {/* Small Corner Filigree Accents */}
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#C5A059] uppercase tracking-[0.25em] border-b border-[#C5A059]/20 pb-2">
                    <span>01</span>
                    <span className="text-xs text-[#C5A059]/60">❖</span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="font-serif-display text-5xl sm:text-6xl text-[#FAF8F5] tracking-tight group-hover:text-[#E3CD9E] transition-colors">
                      4
                    </div>
                    <h3 className="text-xs uppercase tracking-[0.22em] font-medium text-[#C5A059]">
                      Dormitorios
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/80 font-light leading-relaxed pt-1">
                      Estancias amplias, con el principal en suite y vestidor
                    </p>
                  </div>

                  {/* Ledge Base Accent Line */}
                  <div className="pt-2 flex justify-between items-center">
                    <div className="w-12 h-[1px] bg-[#C5A059]/40 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>

              {/* Shelf 2: Baños (Staggered Down) */}
              <div className="lg:translate-y-12 transition-transform duration-500">
                <div className="relative bg-gradient-to-b from-[#1C1814] via-[#151210] to-[#0E0D0C] border-x border-b border-[#C5A059]/35 rounded-b-sm p-6 sm:p-8 space-y-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] hover:border-[#C5A059]/70 group transition-all duration-300">
                  {/* The Shelf / Ledge Top Rail */}
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#9E7D3B] via-[#E3CD9E] to-[#9E7D3B] shadow-[0_2px_8px_rgba(197,160,89,0.5)]"></div>
                  
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#C5A059] uppercase tracking-[0.25em] border-b border-[#C5A059]/20 pb-2">
                    <span>02</span>
                    <span className="text-xs text-[#C5A059]/60">❖</span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="font-serif-display text-5xl sm:text-6xl text-[#FAF8F5] tracking-tight group-hover:text-[#E3CD9E] transition-colors">
                      5
                    </div>
                    <h3 className="text-xs uppercase tracking-[0.22em] font-medium text-[#C5A059]">
                      Baños
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/80 font-light leading-relaxed pt-1">
                      Baños completos con acabados nobles
                    </p>
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <div className="w-12 h-[1px] bg-[#C5A059]/40 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>

              {/* Shelf 3: Garaje (Staggered Slightly Higher) */}
              <div className="lg:-translate-y-4 transition-transform duration-500">
                <div className="relative bg-gradient-to-b from-[#1C1814] via-[#151210] to-[#0E0D0C] border-x border-b border-[#C5A059]/35 rounded-b-sm p-6 sm:p-8 space-y-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] hover:border-[#C5A059]/70 group transition-all duration-300">
                  {/* The Shelf / Ledge Top Rail */}
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#9E7D3B] via-[#E3CD9E] to-[#9E7D3B] shadow-[0_2px_8px_rgba(197,160,89,0.5)]"></div>
                  
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#C5A059] uppercase tracking-[0.25em] border-b border-[#C5A059]/20 pb-2">
                    <span>03</span>
                    <span className="text-xs text-[#C5A059]/60">❖</span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="font-serif-display text-3xl sm:text-4xl text-[#FAF8F5] tracking-tight group-hover:text-[#E3CD9E] transition-colors">
                      Garaje
                    </div>
                    <h3 className="text-xs uppercase tracking-[0.22em] font-medium text-[#C5A059]">
                      Amplio y Privado
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/80 font-light leading-relaxed pt-1">
                      Espacio para varios vehículos
                    </p>
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <div className="w-12 h-[1px] bg-[#C5A059]/40 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>

              {/* Shelf 4: Piscina (Staggered Medium Low) */}
              <div className="lg:translate-y-8 transition-transform duration-500">
                <div className="relative bg-gradient-to-b from-[#1C1814] via-[#151210] to-[#0E0D0C] border-x border-b border-[#C5A059]/35 rounded-b-sm p-6 sm:p-8 space-y-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] hover:border-[#C5A059]/70 group transition-all duration-300">
                  {/* The Shelf / Ledge Top Rail */}
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#9E7D3B] via-[#E3CD9E] to-[#9E7D3B] shadow-[0_2px_8px_rgba(197,160,89,0.5)]"></div>
                  
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#C5A059] uppercase tracking-[0.25em] border-b border-[#C5A059]/20 pb-2">
                    <span>04</span>
                    <span className="text-xs text-[#C5A059]/60">❖</span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="font-serif-display text-3xl sm:text-4xl text-[#FAF8F5] tracking-tight group-hover:text-[#E3CD9E] transition-colors">
                      Piscina
                    </div>
                    <h3 className="text-xs uppercase tracking-[0.22em] font-medium text-[#C5A059]">
                      Privada
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/80 font-light leading-relaxed pt-1">
                      Con solárium y zona de jardín
                    </p>
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <div className="w-12 h-[1px] bg-[#C5A059]/40 group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Ornamental Filigree Crest Accent */}
          <div className="pt-4 flex justify-center items-center">
            <svg className="w-48 sm:w-64 h-5 text-[#C5A059] opacity-75" viewBox="0 0 200 20" fill="none" stroke="currentColor">
              <path d="M0 10h70M130 10h70" strokeWidth="0.75" />
              <path d="M100 2l4 8-4 8-4-8 4-8z" fill="#C5A059" stroke="none" />
              <path d="M85 10c4-4 8-4 12 0-4 4-8 4-12 0z" fill="#C5A059" opacity="0.7" />
              <path d="M115 10c-4-4-8-4-12 0 4 4 8 4 12 0z" fill="#C5A059" opacity="0.7" />
            </svg>
          </div>

        </div>
      </section>

      {/* 3. DESCRIPTION SECTION (Paragraph aligned next to editorial 2-photo collage) */}
      <section id="description-section" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Vertical Images Side: 2 photos in 3:4 format, editorial stepped composition */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative w-full max-w-md mx-auto h-[480px] sm:h-[540px]">
              {/* Decorative architectural background line frame */}
              <div className="absolute inset-1 border border-[#C5A059]/30 -z-10 translate-x-3 translate-y-3 hidden sm:block"></div>

              {/* Photo 1: COCINA_2 (Primary top-left vertical photo) */}
              <div className="absolute top-0 left-0 w-[72%] aspect-[3/4] z-10 shadow-xl border-[4px] border-[#FAF8F5] overflow-hidden group transition-all duration-500 hover:z-30 hover:scale-[1.02]">
                <img
                  src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/COCINA_2_a0imcj.jpg"
                  alt="Cocina principal Villa Villares Altos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/30 to-transparent p-3 text-white">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">Cocina de Alta Gama</p>
                  <p className="font-serif-display text-xs text-[#FAF8F5] truncate">Cocina Principal</p>
                </div>
              </div>

              {/* Photo 2: BAÑO_4 (Secondary bottom-right overlapping vertical photo) */}
              <div className="absolute bottom-0 right-0 w-[58%] aspect-[3/4] z-20 shadow-2xl border-[4px] border-[#FAF8F5] overflow-hidden group transition-all duration-500 hover:z-30 hover:scale-[1.02]">
                <img
                  src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436617/BA%C3%91O_4_gpbsyw.jpg"
                  alt="Baño principal Villa Villares Altos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/30 to-transparent p-3 text-white">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">Detalles Nobles</p>
                  <p className="font-serif-display text-xs text-[#FAF8F5] truncate">Baño Suite</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description Text Side */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                Descripción de la Residencia
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-[#1C1917]">
                Elegancia atemporal en la ubicación más cotizada de Tomares
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#44403C] leading-relaxed font-light">
              <p>{PROPERTY_DETAILS.descriptionParagraph1}</p>
              <p>{PROPERTY_DETAILS.descriptionParagraph2}</p>
            </div>

            {/* 6 Key Feature Points in 2 balanced columns */}
            <div className="pt-4 border-t border-[#E3CD9E]/40 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6">
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="text-xs text-[#1C1917] tracking-wider uppercase font-medium">Vistas despejadas a Sevilla</span>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="text-xs text-[#1C1917] tracking-wider uppercase font-medium">Privacidad & seguridad 24/7</span>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="text-xs text-[#1C1917] tracking-wider uppercase font-medium">Despacho-biblioteca con estanterías de madera maciza</span>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="text-xs text-[#1C1917] tracking-wider uppercase font-medium">Suite principal con vestidor propio</span>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="text-xs text-[#1C1917] tracking-wider uppercase font-medium">Escalinata imperial y escalera de forja</span>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="text-xs text-[#1C1917] tracking-wider uppercase font-medium">Ubicación privilegiada</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. AREA / LOCATION SLOT */}
      <section id="area-location-section" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 overflow-x-hidden">
        <div className="border border-[#E3CD9E]/60 bg-[#FAF8F5] p-3 sm:p-6 md:p-10 overflow-hidden">
          <div className="mb-6 px-1 sm:px-0">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">Entorno & Ubicación</span>
            <h2 className="font-serif-display text-2xl text-[#1C1917]">Villares Altos, Tomares (Sevilla)</h2>
          </div>

          <EntornoMapa />
        </div>
      </section>

      {/* 5. GALLERY CTA BLOCK */}
      <section id="gallery-cta-section" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="relative bg-[#1C1917] text-[#FAF8F5] p-8 sm:p-12 lg:p-16 border border-[#C5A059]/40 overflow-hidden text-center rounded-sm space-y-10">
          
          {/* Centered Header & CTA Button */}
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-medium block">
              Recorrido Fotográfico Completo
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-[#FAF8F5] leading-snug">
              Descubre las estancias de esta magnífica propiedad
            </h2>
            <p className="text-xs sm:text-sm text-[#D5C29D] tracking-wider max-w-2xl mx-auto leading-relaxed">
              Explore la galería editorial de estancias, patios, salones y zonas ajardinadas en formato vertical.
            </p>

            <div className="pt-2 flex justify-center">
              <button
                id="gallery-cta-btn"
                onClick={() => {
                  setActiveTab('gallery');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center space-x-3 bg-[#C5A059] hover:bg-[#9E7D3B] text-white px-8 py-3.5 text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-md group border border-[#D5C29D]/30 cursor-pointer"
              >
                <span>Ver Galería</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Row of 3 Vertical 3:4 Images with Labels in bottom-left */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 pt-2">
            
            {/* Image 1: Pasillo Superior */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-[#C5A059]/30 shadow-lg group">
              <img
                src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/PASILLO_ARRIBA_2_kcjflk.jpg"
                alt="Pasillo Superior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-left">
                <span className="inline-block px-3 py-1.5 bg-[#1C1917]/80 backdrop-blur-xs border border-[#C5A059]/50 text-[#FAF8F5] font-serif-display text-xs sm:text-sm tracking-wide rounded-xs">
                  Pasillo Superior
                </span>
              </div>
            </div>

            {/* Image 2: Piscina */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-[#C5A059]/30 shadow-lg group">
              <img
                src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/PISCINA_2_id6mvt.jpg"
                alt="Piscina"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-left">
                <span className="inline-block px-3 py-1.5 bg-[#1C1917]/80 backdrop-blur-xs border border-[#C5A059]/50 text-[#FAF8F5] font-serif-display text-xs sm:text-sm tracking-wide rounded-xs">
                  Piscina
                </span>
              </div>
            </div>

            {/* Image 3: Salón */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-[#C5A059]/30 shadow-lg group">
              <img
                src="https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_3_aajprb.jpg"
                alt="Salón"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-left">
                <span className="inline-block px-3 py-1.5 bg-[#1C1917]/80 backdrop-blur-xs border border-[#C5A059]/50 text-[#FAF8F5] font-serif-display text-xs sm:text-sm tracking-wide rounded-xs">
                  Salón
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. MORTGAGE CALCULATOR SLOT */}
      <section id="mortgage-calc-section" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="border border-[#E3CD9E]/60 bg-[#FAF8F5] p-6 sm:p-10">
          <div className="mb-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">Financiación Hipotecaria</span>
            <h2 className="font-serif-display text-2xl text-[#1C1917]">Calculadora de Hipoteca</h2>
          </div>

          {/* Mortgage Calculator Slot */}
          <div id="calc-slot" ref={calcRef}></div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact-section" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 scroll-mt-28">
        <div className="bg-[#FAF8F5] border border-[#C5A059]/40 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Agency Info Side */}
            <div className="lg:col-span-5 space-y-6">
              {/* Premium Fused Advisor Portrait Header */}
              <div className="relative p-4 sm:p-5 -mx-2 -mt-2 bg-gradient-to-r from-[#4A1218]/15 via-[#F3ECE2]/80 to-transparent border-b border-[#E3CD9E]/60 rounded-xs flex items-center gap-4 sm:gap-5 overflow-hidden">
                {/* Soft background aura linking photo background with card tint */}
                <div className="absolute -left-6 -top-6 w-36 h-36 bg-[#5A151C]/15 rounded-full blur-xl pointer-events-none"></div>
                
                {/* Fused Photo of Magdalena with smooth radial gradient mask */}
                <div className="relative shrink-0 w-24 h-28 sm:w-28 sm:h-32 overflow-hidden rounded-xs z-10">
                  <img
                    src="https://i.ibb.co/3yvvt76w/imagen.jpg"
                    alt="Asesora Comercial Magdalena"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top scale-105 contrast-[1.02]"
                    style={{
                      WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 40%, transparent 88%)',
                      maskImage: 'radial-gradient(ellipse at 50% 45%, black 40%, transparent 88%)'
                    }}
                  />
                </div>

                {/* Text info next to photo */}
                <div className="space-y-1.5 min-w-0 flex-1 z-10">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#C5A059] font-medium block">
                    Atención Exclusiva
                  </span>
                  <h2 className="font-serif-display text-xl sm:text-2xl text-[#1C1917] leading-snug">
                    {PROPERTY_DETAILS.agencyName}
                  </h2>
                  <div className="pt-0.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></span>
                    <p className="text-[11px] sm:text-xs text-[#8A1C24] font-semibold tracking-wider uppercase">
                      Asesora Comercial: Magdalena
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#44403C] leading-relaxed">
                Contacte directamente con la asesora Magdalena para concertar una visita privada o solicitar la memoria de calidades completa.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={PROPERTY_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-sm text-[#1C1917] hover:text-[#C5A059] transition-colors p-3 bg-[#F3ECE2]/70 border border-[#C5A059]/40 group"
                >
                  <Phone className="w-4 h-4 text-[#C5A059] group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block text-[10px] text-[#A39B8E] uppercase tracking-wider">Asesora Magdalena · WhatsApp / Tel.</span>
                    <span className="font-medium tracking-wider font-mono text-base">{PROPERTY_DETAILS.agencyPhone}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${PROPERTY_DETAILS.agencyEmail}`}
                  className="flex items-center space-x-3 text-sm text-[#1C1917] hover:text-[#C5A059] transition-colors p-3 bg-[#F3ECE2]/50 border border-[#E3CD9E]/40"
                >
                  <Mail className="w-4 h-4 text-[#C5A059]" />
                  <div>
                    <span className="block text-[10px] text-[#A39B8E] uppercase tracking-wider">Correo Electrónico</span>
                    <span className="font-medium tracking-wider">{PROPERTY_DETAILS.agencyEmail}</span>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-sm text-[#1C1917] p-3 bg-[#F3ECE2]/50 border border-[#E3CD9E]/40">
                  <MapPin className="w-4 h-4 text-[#C5A059]" />
                  <div>
                    <span className="block text-[10px] text-[#A39B8E] uppercase tracking-wider">Oficina Principal</span>
                    <span className="font-medium tracking-wider">{PROPERTY_DETAILS.agencyAddress}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Contact Form */}
            <div className="lg:col-span-7 bg-[#F3ECE2]/40 p-6 sm:p-8 border border-[#E3CD9E]/60">
              <h3 className="font-serif-display text-2xl text-[#1C1917] mb-2">Solicitar Información o Visita</h3>
              <p className="text-xs text-[#44403C] mb-6">Complete sus datos y un asesor senior le atenderá a la mayor brevedad.</p>

              {submitted ? (
                <div className="p-6 bg-[#FAF8F5] border border-[#C5A059] text-center space-y-3 animate-fadeIn">
                  <div className="w-10 h-10 bg-[#C5A059] text-white rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif-display text-xl text-[#1C1917]">Solicitud Recibida Correctamente</h4>
                  <p className="text-xs text-[#44403C]">
                    Gracias por su interés en Villa Villares Altos. Un asesor de Comprarcasa Suhogar Sevilla contactará con usted en el teléfono proporcionado.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs uppercase tracking-widest text-[#C5A059] hover:underline"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#1C1917] mb-1 font-medium">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ej. Sra. Carmen Rodríguez"
                      className="w-full bg-[#FAF8F5] border border-[#E3CD9E] px-4 py-3 text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#1C1917] mb-1 font-medium">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Ej. +34 600 000 000"
                        className="w-full bg-[#FAF8F5] border border-[#E3CD9E] px-4 py-3 text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#1C1917] mb-1 font-medium">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ejemplo@correo.com"
                        className="w-full bg-[#FAF8F5] border border-[#E3CD9E] px-4 py-3 text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#1C1917] mb-1 font-medium">
                      Mensaje / Observaciones
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Deseo recibir dossier en PDF y acordar una visita privada..."
                      className="w-full bg-[#FAF8F5] border border-[#E3CD9E] px-4 py-3 text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1C1917] hover:bg-[#C5A059] text-white py-4 text-xs uppercase tracking-[0.25em] transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Enviar Solicitud de Visita</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
