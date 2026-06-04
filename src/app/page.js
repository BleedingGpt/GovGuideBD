'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/Hero';
import CategoryBento from '@/components/CategoryBento';

const translations = {
  en: {
    howItWorks: 'How It Works',
    howItWorksDesc: 'Get the information you need in 3 simple steps',
    step1Title: '1. Search', step1Desc: 'Search for the service you need or browse by category',
    step2Title: '2. View Details', step2Desc: 'Get all the required documents, fees, and processing time',
    step3Title: '3. Visit Office', step3Desc: 'Visit the nearest office with your documents and apply',
    ctaTitle: 'Need Help Finding a Service?',
    ctaDesc: "Can't find what you're looking for? We're here to help you.",
    contact: 'Contact Us'
  },
  bn: {
    howItWorks: 'কিভাবে কাজ করে',
    howItWorksDesc: '৩ সহজ ধাপে তথ্য পান',
    step1Title: '১. সার্চ', step1Desc: 'সেবা খুঁজুন বা ক্যাটেগরি দেখুন',
    step2Title: '২. বিবরনী দেখুন', step2Desc: 'প্রয়োজনীয় ডকুমেন্ট, ফি এবং সময় জানুন',
    step3Title: '৩. অফিসে যান', step3Desc: 'ডকুমেন্ট নিয়ে নিকটস্থ অফিসে যান',
    ctaTitle: 'সেবা খুঁজে পাচ্ছেন না?',
    ctaDesc: 'আমরা আপনাকে সাহায্য করতে পারি।',
    contact: 'যোগাযোগ করুন'
  }
};

export default function Home() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en';
    }
    return 'en';
  });

  useEffect(() => {
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  return (
    <>
      <Hero />
      <CategoryBento />
      
      {/* How It Works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">{t.howItWorks}</h2>
            <p className="text-slate-600">{t.howItWorksDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">{t.step1Title}</h3>
              <p className="text-slate-600">{t.step1Desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📋</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">{t.step2Title}</h3>
              <p className="text-slate-600">{t.step2Desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">{t.step3Title}</h3>
              <p className="text-slate-600">{t.step3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t.ctaTitle}</h2>
          <p className="text-blue-100 mb-8">{t.ctaDesc}</p>
          <a href="/contact" className="inline-block px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors">
            {t.contact}
          </a>
        </div>
      </section>
    </>
  );
}