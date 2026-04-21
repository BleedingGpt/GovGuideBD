'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const translations = {
  en: { title: 'All Services', subtitle: 'Browse all government services available in Bangladesh', search: 'Search services...', noResults: 'No services found', tryDifferent: 'Try a different search or category' },
  bn: { title: 'সমস্ত সেবা', subtitle: 'বাংলাদেশের সমস্ত সরকারি সেবা', search: 'সেবা খুঁজুন...', noResults: 'কোন সেবা পাওয়া যায়নি', tryDifferent: 'অন্য সার্চ বা ক্যাটেগরি চেষ্টা করুন' }
};

export default function ServicesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-14 md:pt-16 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ServicesContent />
    </Suspense>
  );
}

function ServicesContent() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category');
  
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(urlCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setLang(localStorage.getItem('lang') || 'en');
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  // Fetch services from API
  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data);
        if (urlCategory) {
          setActiveCategory(urlCategory);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching services:', err);
        setLoading(false);
      });
  }, []);

  // Filter services
  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = !searchQuery || 
      service.title_en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.title_bn?.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // Category counts
  const categories = [
    { id: 'all', title_en: 'All Services', title_bn: 'সমস্ত সেবা', count: services.length },
    { id: 'nid', title_en: 'National ID', title_bn: 'এনআইডি', count: services.filter(s => s.category === 'nid').length },
    { id: 'passport', title_en: 'Passport', title_bn: 'পাসপোর্ট', count: services.filter(s => s.category === 'passport').length },
    { id: 'business', title_en: 'Business', title_bn: 'ব্যবসা', count: services.filter(s => s.category === 'business').length },
    { id: 'land', title_en: 'Land', title_bn: 'জমি', count: services.filter(s => s.category === 'land').length },
  ];

  // Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card',
        { y: 20, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.4, 
          stagger: 0.05, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
    return () => ctx.revert();
  }, [filteredServices]);

  if (loading) {
    return (
      <div className="min-h-screen pt-14 md:pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">{lang === 'bn' ? 'সেবা লোড হচ্ছে...' : 'Loading services...'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            {t.title}
          </h1>
          <p className="text-slate-600 text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 md:px-4 py-6 md:py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700 transition-colors"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.id
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-slate-600 border border-gray-200 hover:border-blue-700 hover:text-blue-700'
              }`}
            >
              {lang === 'bn' ? cat.title_bn : cat.title_en}
              <span className="ml-1 text-xs opacity-75">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredServices.map((service, index) => (
              <Link
                key={service._id}
                href={`/service/${service._id}`}
                className="service-card bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-100 hover:shadow-md hover:border-blue-700 transition-all group"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl md:text-2xl">
                      {service.category === 'nid' && '🪪'}
                      {service.category === 'passport' && '📘'}
                      {service.category === 'business' && '💼'}
                      {service.category === 'land' && '🏡'}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-800 text-sm md:text-base truncate">
                      {lang === 'bn' && service.title_bn ? service.title_bn : service.title_en}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm truncate">
                      {lang === 'bn' ? service.title_en : service.title_bn}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3 md:mt-4 pt-3 border-t border-gray-100">
                  <span className="text-slate-600 text-xs md:text-sm">
                    {service.fees === 0 ? 'Free' : `৳${service.fees}`}
                  </span>
                  <span className="text-slate-500 text-xs md:text-sm">{service.processing_time}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">{t.noResults}</h3>
            <p className="text-slate-600">{t.tryDifferent}</p>
          </div>
        )}
      </div>
    </div>
  );
}