'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const translations = {
  en: {
    title: 'Search Results',
    showing: 'Showing results for',
    searchPlaceholder: 'Search services...',
    search: 'Search',
    resultsFound: 'results found',
    noResults: 'No results found',
    tryDifferent: 'Try different keywords',
    browseAll: 'Browse all services',
  },
  bn: {
    title: 'অনুসন্ধান ফলাফল',
    showing: 'ফলাফল দেখাচ্ছে',
    searchPlaceholder: 'সেবা খুঁজুন...',
    search: 'অনুসন্ধান',
    resultsFound: 'টি ফলাফল পাওয়া গেছে',
    noResults: 'কোন ফলাফল পাওয়া যায়নি',
    tryDifferent: 'অন্য কিওয়ার্ড চেষ্টা করুন',
    browseAll: 'সমস্ত সেবা দেখুন',
  }
};

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-14 md:pt-16 bg-slate-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [lang, setLang] = useState('en');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(query);

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'en';
    setLang(savedLang);
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  useEffect(() => {
    if (!query) {
      setLoading(false);
      return;
    }
    
    const currentLang = localStorage.getItem('lang') || 'en';
    
    // Use AI Smart Search
    fetch('/api/ai/search/smart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: query, lang: currentLang })
    })
      .then(res => res.json())
      .then(data => {
        if (data.results && data.results.length > 0) {
          setServices(data.results);
        } else {
          // Fallback to regular search
          return fetch('/api/services');
        }
      })
      .then(res => {
        if (res && !res.ok) throw new Error('AI search failed');
        return res ? res.json() : null;
      })
      .then(fallbackData => {
        if (fallbackData) {
          const filtered = fallbackData.filter(service => 
            service.title_en?.toLowerCase().includes(query.toLowerCase()) ||
            service.title_bn?.includes(query) ||
            service.description_en?.toLowerCase().includes(query.toLowerCase()) ||
            service.category?.toLowerCase().includes(query.toLowerCase())
          );
          setServices(filtered);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, [query, lang]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{t.title}</h1>
          <p className="text-slate-600 text-sm md:text-base">
            {query ? `${t.showing} "${query}"` : t.searchPlaceholder}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <div className="mb-6">
          <form onSubmit={handleSearch} className="relative">
            <div className="flex items-center bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 flex items-center">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 px-2 py-3 outline-none text-slate-700"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-700 text-white font-medium hover:bg-blue-800"
              >
                {t.search}
              </button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : services.length > 0 ? (
          <>
            <p className="text-slate-600 mb-4">{services.length} {t.resultsFound}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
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
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="text-slate-600 text-xs">
                      {service.fees === 0 ? 'Free' : `৳${service.fees}`}
                    </span>
                    <span className="text-slate-500 text-xs">{service.processing_time}</span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">{t.noResults}</h3>
            <p className="text-slate-600 mb-4">{t.tryDifferent}</p>
            <a href="/services" className="text-blue-700 hover:underline">{t.browseAll}</a>
          </div>
        )}
      </div>
    </div>
  );
}