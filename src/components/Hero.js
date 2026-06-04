'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const translations = {
  en: { title: 'Find Government Services', title2: 'Easily in One Place', subtitle: 'Get all the information you need about NID, Passport, Land, Business registration and more. Simple, fast, and reliable.', search: 'Search services...', popular: 'Popular:', services: 'Services', available: 'Available', free: 'Free', toUse: 'To Use' },
  bn: { title: 'সরকারি সেবা খুঁজুন', title2: 'সহজে এক জায়গায়', subtitle: 'এনআইডি, পাসপোর্ট, জমি, ব্যবসা সম্পর্কে সব তথ্য পান।', search: 'সেবা খুঁজুন...', popular: 'জনপ্রিয়:', services: 'সেবা', available: 'উপলব্ধ', free: 'বিনামূল্যে', toUse: 'ব্যবহার' }
};

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en';
    }
    return 'en';
  });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-title',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );
      gsap.fromTo('.hero-subtitle',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power2.out' }
      );
      gsap.fromTo('.hero-search',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.4, ease: 'power2.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/services?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const popularSearches_en = [{ label: 'NID', query: 'NID' }, { label: 'Passport', query: 'Passport' }, { label: 'Birth Cert', query: 'Birth Certificate' }, { label: 'Trade License', query: 'Trade License' }];
  const popularSearches_bn = [{ label: 'এনআইডি', query: 'NID' }, { label: 'পাসপোর্ট', query: 'Passport' }, { label: 'জন্মনিবন্ধন', query: 'Birth Certificate' }, { label: 'ট্রেড লাইসেন্স', query: 'Trade License' }];
  const popularSearches = lang === 'bn' ? popularSearches_bn : popularSearches_en;

  return (
    <section 
      ref={containerRef}
      className="relative pt-20 pb-12 md:pt-24 md:pb-16 px-3 md:px-4 bg-gradient-to-b from-slate-50 to-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-4 md:top-10 left-4 md:left-10 w-40 h-40 md:w-72 md:h-72 bg-blue-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-4 md:bottom-10 right-4 md:right-10 w-48 h-48 md:w-96 md:h-96 bg-cyan-100 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="hero-title inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-blue-50 rounded-full mb-4 md:mb-6">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs md:text-sm text-blue-700 font-medium whitespace-nowrap">
            Bangladesh Government Services
          </span>
        </div>

        {/* Title */}
        <h1 className="hero-title text-2xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-3 md:mb-4 px-2">
          {t.title}
          <span className="block text-blue-700 mt-1">{t.title2}</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-sm md:text-lg text-slate-600 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
          {t.subtitle}
        </p>

        {/* Search Box - Fully Responsive */}
        <div className="hero-search max-w-2xl mx-auto px-2 md:px-0">
          <form onSubmit={handleSearch} className="relative">
            <div className="flex flex-col sm:flex-row items-stretch bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Search Icon */}
              <div className="p-3 md:p-4 flex items-center justify-center sm:justify-start">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              
              {/* Input */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.search}
                className="flex-1 px-2 py-3 md:py-5 outline-none text-slate-700 placeholder-slate-400 text-sm md:text-base"
              />
              
              {/* Submit Button */}
              <button
                type="submit"
                className="px-4 md:px-8 py-3 md:py-5 bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors text-sm md:text-base mt-2 sm:mt-0"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Suggestions - Wraps properly on mobile */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2 mt-3 md:mt-4 px-2">
            <span className="text-xs md:text-sm text-slate-500 mr-1">{t.popular}</span>
            {popularSearches.map((item) => (
              <button 
                key={item.query}
                onClick={() => setSearchQuery(item.query)}
                className="px-2 py-1 md:px-3 md:py-1 text-xs md:text-sm bg-gray-100 text-slate-600 rounded-full hover:bg-gray-200 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats - Stack on mobile, row on tablet+ */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 lg:gap-16 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-gray-100">
          <div className="text-center min-w-[80px]">
            <div className="text-xl md:text-3xl font-bold text-slate-800">500+</div>
            <div className="text-xs md:text-sm text-slate-500">{t.services}</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>
          <div className="text-center min-w-[80px]">
            <div className="text-xl md:text-3xl font-bold text-slate-800">24/7</div>
            <div className="text-xs md:text-sm text-slate-500">{t.available}</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>
          <div className="text-center min-w-[80px]">
            <div className="text-xl md:text-3xl font-bold text-slate-800">{t.free}</div>
            <div className="text-xs md:text-sm text-slate-500">{t.toUse}</div>
          </div>
        </div>
      </div>
    </section>
  );
}