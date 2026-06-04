'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const translations = {
  en: { title: 'Browse by Category', subtitle: 'Find the service you need quickly', viewAll: 'View All Categories' },
  bn: { title: 'ক্যাটেগরি অনুযায়ী দেখুন', subtitle: 'আপনার প্রয়োজনীয় সেবা খুঁজুন', viewAll: 'সমস্ত ক্যাটেগরি' }
};

const categories = [
  {
    id: 'nid',
    title_en: 'National ID',
    title_bn: 'জাতীয় পরিচয়পত্র',
    icon: '🪪',
    color: 'bg-blue-50',
    bgColor: 'bg-blue-600',
    count: '45'
  },
  {
    id: 'passport',
    title_en: 'Passport',
    title_bn: 'পাসপোর্ট',
    icon: '📘',
    color: 'bg-indigo-50',
    bgColor: 'bg-indigo-600',
    count: '12'
  },
  {
    id: 'land',
    title_en: 'Land & Property',
    title_bn: 'জমি ও সম্পত্তি',
    icon: '🏡',
    color: 'bg-emerald-50',
    bgColor: 'bg-emerald-600',
    count: '28'
  },
  {
    id: 'business',
    title_en: 'Business',
    title_bn: 'ব্যবসা',
    icon: '💼',
    color: 'bg-amber-50',
    bgColor: 'bg-amber-600',
    count: '35'
  },
  {
    id: 'education',
    title_en: 'Education',
    title_bn: 'শিক্ষা',
    icon: '🎓',
    color: 'bg-purple-50',
    bgColor: 'bg-purple-600',
    count: '22'
  },
  {
    id: 'health',
    title_en: 'Health',
    title_bn: 'স্বাস্থ্য',
    icon: '🏥',
    color: 'bg-rose-50',
    bgColor: 'bg-rose-600',
    count: '18'
  }
];

export default function CategoryBento() {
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.bento-card',
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.5, 
          stagger: 0.08, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.bento-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-12 md:py-16 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            {t.title}
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Bento Grid - Responsive */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/services?category=${category.id}`}
              className={`
                bento-card relative ${category.color} rounded-xl md:rounded-2xl p-3 md:p-6 
                hover:shadow-md transition-all duration-300 group cursor-pointer 
                flex flex-col justify-between min-h-[100px] md:min-h-[140px]
                ${index === 0 ? 'col-span-2 row-span-2' : ''}
              `}
            >
              {/* Icon */}
              <div className="text-2xl md:text-4xl mb-2 md:mb-3">
                {category.icon}
              </div>
              
              {/* Title */}
              <div>
                <h3 className="font-semibold text-slate-800 text-xs md:text-lg leading-tight">
                  {lang === 'bn' ? category.title_bn : category.title_en}
                </h3>
                <p className="text-slate-500 text-xs mt-0.5 md:mt-1 hidden sm:block">
                  {lang === 'bn' ? category.title_en : category.title_bn}
                </p>
              </div>
              
              {/* Count Badge */}
              <div className="absolute top-2 right-2 md:top-3 md:right-3">
                <span className={`
                  inline-flex items-center justify-center
                  px-1.5 py-0.5 md:px-3 md:py-1 
                  ${category.bgColor} text-white 
                  text-[10px] md:text-xs font-medium rounded-full
                  whitespace-nowrap
                `}>
                  {category.count}
                </span>
              </div>
              
              {/* Arrow */}
              <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-slate-600 text-sm md:text-lg">→</span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-white border-2 border-blue-700 text-blue-700 text-sm md:text-base font-medium rounded-lg md:rounded-xl hover:bg-blue-700 hover:text-white transition-colors"
          >
{t.viewAll}
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}