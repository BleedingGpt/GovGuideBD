'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '500+', label_en: 'Services', label_bn: 'সেবা' },
  { value: '64', label_en: 'Districts', label_bn: 'জেলা' },
  { value: '24/7', label_en: 'Available', label_bn: 'উপলব্ধ' },
  { value: 'Free', label_en: 'To Use', label_bn: 'ব্যবহার' }
];

const features = [
  { icon: '🔍', title_en: 'Smart Search', title_bn: 'স্মার্ট সার্চ', desc_en: 'Find services instantly with AI-powered search', desc_bn: 'AI-চালিত সার্চ দিয়ে সেবা খুঁজুন' },
  { icon: '📱', title_en: 'Mobile Friendly', title_bn: 'মোবাইল ফ্রেন্ডলি', desc_en: 'Access from any device, anywhere', desc_bn: 'যেকোনো ডিভাইস থেকে অ্যাক্সেস করুন' },
  { icon: '🌐', title_en: 'Bilingual', title_bn: 'দ্বিভাষী', desc_en: 'Information in English and Bengali', desc_bn: 'ইংরেজি ও বাংলায় তথ্য' },
  { icon: '⚡', title_en: 'Quick Info', title_bn: 'দ্রুত তথ্য', desc_en: 'Documents, fees, processing time at a glance', desc_bn: 'ডকুমেন্ট, ফি, প্রসেসিং টাইম এক ঝলকে' }
];

const translations = {
  en: {
    title: 'Your One-Stop Platform for Bangladesh Government Services',
    subtitle: 'GovGuide helps Bangladeshi citizens find all government services in one place.',
    mission: 'Our Mission', offer: 'What We Offer', contact: 'Get in Touch', ctaTitle: 'Ready to Find Your Service?',
    ctaDesc: 'Browse hundreds of government services in one place.', browse: 'Browse Services', disclaimer: 'Disclaimer',
    disclaimerText: 'GovGuide BD is an unofficial platform that provides information about government services.',
    aboutLabel: 'About GovGuide BD', contactText: "Have questions or suggestions? We'd love to hear from you.",
    emailBtn: 'Email Support', callBtn: 'Call 166001'
  },
  bn: {
    title: 'বাংলাদেশ সরকারি সেবার একটি প্ল্যাটফর্ম',
    subtitle: 'গভগাইড বাংলাদেশি নাগরিকদের সব সরকারি সেবা এক জায়গায় খুঁজে পেতে সাহায্য করে।',
    mission: 'আমাদের লক্ষ্য', offer: 'আমরা কী দেই', contact: 'যোগাযোগ', ctaTitle: 'আপনার সেবা খুঁজে পেতে?',
    ctaDesc: 'এক জায়গায় শত শত সরকারি সেবা দেখুন।', browse: 'সেবা দেখুন', disclaimer: 'দায়বদ্ধতা',
    disclaimerText: 'গভগাইড বিডি সরকারি সেবা সম্পর্কে তথ্য প্রদান করে।',
    aboutLabel: 'গভগাইড বিডি সম্পর্কে', contactText: 'প্রশ্ন থাকলে জানান।',
    emailBtn: 'ইমেইল', callBtn: 'কল ১৬৬০০১'
  }
};

const missionCards = [
  { icon: '🎯', title_en: 'Simplify Access', title_bn: 'সহজ অ্যাক্সেস', desc_en: 'Make government services easy to find and understand for every Bangladeshi citizen.', desc_bn: 'সরকারি সেবা সহজে খুঁজে পান।' },
  { icon: '💡', title_en: 'Reduce Hassle', title_bn: 'সময় বাঁচান', desc_en: 'Save time by knowing exactly what documents you need before visiting an office.', desc_bn: 'কোন ডকুমেন্ট লাগবে জানুন আগে।' },
  { icon: '🔄', title_en: 'Keep Updated', title_bn: 'আপডেট থাকুন', desc_en: 'Stay informed about processing times, fees, and requirements.', desc_bn: 'সময়, ফি এবং প্রয়োজনীয়তা জানুন।' },
  { icon: '🌍', title_en: 'Everyone Welcome', title_bn: 'সবার জন্য', desc_en: 'Available in both English and Bengali for all citizens.', desc_bn: 'ইংরেজি ও বাংলায় উপলব্ধ।' }
];

export default function AboutPage() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en';
    }
    return 'en';
  });

  useEffect(() => {
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' });
      gsap.fromTo('.about-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.about-grid', start: 'top 80%' } });
    });
    return () => { ctx.revert(); window.removeEventListener('lang-changed', handleLang); };
  }, []);

  const t = translations[lang] || translations.en;

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <section className="about-hero bg-white border-b border-gray-100 px-3 md:px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-blue-700 font-medium">{t.aboutLabel}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">{t.title}</h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">{t.subtitle}</p>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-3 md:px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4">
                <div className="text-2xl md:text-4xl font-bold text-blue-700">{stat.value}</div>
                <div className="text-sm text-slate-600">{lang === 'bn' ? stat.label_bn : stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-3 md:px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-8">{t.mission}</h2>
          <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {missionCards.map((card, index) => (
              <div key={index} className="bg-white rounded-xl md:rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="font-semibold text-slate-800 mb-2">{lang === 'bn' ? card.title_bn : card.title_en}</h3>
                <p className="text-slate-600 text-sm">{lang === 'bn' ? card.desc_bn : card.desc_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white px-3 md:px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-8">{t.offer}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-50 rounded-xl md:rounded-2xl p-6 text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-slate-800 mb-2">{lang === 'bn' ? feature.title_bn : feature.title_en}</h3>
                <p className="text-slate-600 text-sm">{lang === 'bn' ? feature.desc_bn : feature.desc_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-3 md:px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">{t.contact}</h2>
          <p className="text-slate-600 mb-8">{t.contactText}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="mailto:support@govguide.bd" className="px-6 py-3 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors">📧 {t.emailBtn}</Link>
            <a href="tel:166001" className="px-6 py-3 bg-white border-2 border-blue-700 text-blue-700 font-medium rounded-xl hover:bg-blue-700 hover:text-white transition-colors">📞 {t.callBtn}</a>
          </div>
          <div className="mt-12 p-6 bg-slate-100 rounded-xl">
            <h3 className="font-semibold text-slate-800 mb-4">{t.disclaimer}</h3>
            <p className="text-slate-600 text-sm">{t.disclaimerText}</p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-blue-700 px-3 md:px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{t.ctaTitle}</h2>
          <p className="text-blue-100 mb-6">{t.ctaDesc}</p>
          <Link href="/services" className="inline-block px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors">{t.browse}</Link>
        </div>
      </section>
    </div>
  );
}
