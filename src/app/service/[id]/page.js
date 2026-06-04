'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { ProcedureGuide } from '@/components/StepByStepWizard';
import DocumentChecklist from '@/components/DocumentChecklist';

export default function ServiceDetail() {
  const params = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('procedure');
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

  useEffect(() => {
    // Fetch service from API
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data) || data.length === 0) {
          console.error('API returned invalid data:', data);
          setService(null);
          setLoading(false);
          return;
        }
        const found = data.find(s => s._id === params.id);
        if (found) {
          setService(found);
        } else {
          setService(data[0] || null);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, [params.id]);

  useEffect(() => {
    if (!loading && service) {
      gsap.fromTo('.service-content', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' });
    }
  }, [loading, service]);

  const t = {
    en: {
      home: 'Home', services: 'Services', loading: 'Loading...', notFound: 'Service Not Found', goHome: 'Go Home',
      procedure: 'Procedure', documents: 'Documents', offices: 'Offices', related: 'Related', legal: 'Legal',
      stepByStep: 'Step-by-Step Guide', stepByStepDesc: 'Follow these steps to complete your application — no confusion, no mistakes.',
      requiredDocs: 'Required Documents', docsNote: 'All documents must be original. Bring originals for verification.',
      quickInfo: 'Quick Info', fee: 'Fee', processingTime: 'Processing Time', language: 'Language',
      startAppFree: 'Start Application', startAppPremium: 'Buy Premium Guide', startAppDesc: 'Get step-by-step guided application with our Premium service',
      needHelp: 'Need Help?', call: 'Call',
      actLaw: 'Act / Law', rules: 'Rules', relevantSection: 'Relevant Section', gazette: 'Gazette',
      source: 'Source: Bangladesh Election Commission | Last updated: January 2026',
      updated: 'Updated:', free: 'Free', noLoc: 'Location not available'
    },
    bn: {
      home: 'হোম', services: 'সেবাসমূহ', loading: 'লোড হচ্ছে...', notFound: 'সেবা পাওয়া যায়নি', goHome: 'হোমে যান',
      procedure: 'পদ্ধতি', documents: 'ডকুমেন্ট', offices: 'অফিস', related: 'সম্পর্কিত', legal: 'আইনি',
      stepByStep: 'ধাপে ধাপে নির্দেশিকা', stepByStepDesc: 'আবেদন সম্পন্ন করতে এই ধাপগুলো অনুসরণ করুন — কোনো ঝামেলা নেই, কোনো ভুল নেই।',
      requiredDocs: 'প্রয়োজনীয় ডকুমেন্ট', docsNote: 'সব ডকুমেন্টের মূল কপি আনতে হবে।',
      quickInfo: 'দ্রুত তথ্য', fee: 'ফি', processingTime: 'সময়', language: 'ভাষা',
      startAppFree: 'আবেদন শুরু', startAppPremium: 'প্রিমিয়াম গাইড কিনুন', startAppDesc: 'প্রিমিয়াম সার্ভিসে ধাপে ধাপে গাইড পান',
      needHelp: 'সাহায্য দরকার?', call: 'কল',
      actLaw: 'আইন', rules: 'বিধি', relevantSection: 'প্রাসঙ্গিক ধারা', gazette: 'গেজেট',
      source: 'সূত্র: বাংলাদেশ নির্বাচন কমিশন | সর্বশেষ আপডেট: জানুয়ারি ২০২৬',
      updated: 'আপডেট:', free: 'বিনামূল্যে', noLoc: 'অবস্থান পাওয়া যায়নি'
    }
  };

  const tt = t[lang] || t.en;

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">{tt.loading}</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-xl font-bold text-slate-800 mb-2">{tt.notFound}</h1>
          <Link href="/" className="text-blue-700 hover:underline">{tt.goHome}</Link>
        </div>
      </div>
    );
  }

  const desc = lang === 'bn' && service.description_bn ? service.description_bn : (service.description_en || '');
  const title = lang === 'bn' && service.title_bn ? service.title_bn : service.title_en;

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-xs md:text-sm overflow-x-auto">
          <Link href="/" className="text-slate-500 hover:text-blue-700 whitespace-nowrap">{tt.home}</Link>
          <span className="text-slate-400">/</span>
          <Link href="/services" className="text-slate-500 hover:text-blue-700 whitespace-nowrap">{tt.services}</Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-700 truncate">{title}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <div className="service-content grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl md:text-3xl">
                    {service.category === 'nid' && '🪪'}
                    {service.category === 'passport' && '📘'}
                    {service.category === 'business' && '💼'}
                    {service.category === 'land' && '🏡'}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-xl md:text-2xl font-bold text-slate-800 truncate">{title}</h1>
                  <p className="text-slate-600 text-sm md:text-base mt-1">
                    {lang === 'bn' ? service.title_en : service.title_bn}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {service.category?.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-500">{tt.updated} Jan 2026</span>
                  </div>
                </div>
              </div>
              <p className="text-slate-600 mt-4 md:mt-6 text-sm md:text-base leading-relaxed">{desc}</p>
            </div>

            <div className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="flex overflow-x-auto border-b border-gray-100">
                <button onClick={() => setActiveTab('procedure')} className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'procedure' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' : 'text-slate-600 hover:text-slate-800'}`}>
                  🎯 {tt.procedure}
                </button>
                <button onClick={() => setActiveTab('docs')} className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'docs' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' : 'text-slate-600 hover:text-slate-800'}`}>
                  📋 {tt.documents}
                </button>
                <button onClick={() => setActiveTab('offices')} className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'offices' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' : 'text-slate-600 hover:text-slate-800'}`}>
                  🏢 {tt.offices}
                </button>
                <button onClick={() => setActiveTab('related')} className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'related' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' : 'text-slate-600 hover:text-slate-800'}`}>
                  🔗 {tt.related}
                </button>
                <button onClick={() => setActiveTab('legal')} className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'legal' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' : 'text-slate-600 hover:text-slate-800'}`}>
                  ⚖️ {tt.legal}
                </button>
              </div>

              <div className="p-4 md:p-6">
                {activeTab === 'procedure' && (
                  <div>
                    <div className="mb-4">
                      <h3 className="font-semibold text-slate-800 text-base md:text-lg">🎯 {tt.stepByStep}</h3>
                      <p className="text-xs md:text-sm text-slate-500 mt-1">{tt.stepByStepDesc}</p>
                    </div>
                    <ProcedureGuide service={service} lang={lang} />
                  </div>
                )}

                {activeTab === 'docs' && (
                  <div>
                    <DocumentChecklist service={service} lang={lang} />
                  </div>
                )}

                {activeTab === 'offices' && (
                  <div className="space-y-3 md:space-y-4">
                    {(service.office_info?.locations || []).length > 0 ? (
                      (service.office_info.locations || []).map((loc, index) => {
                        // Use Bangla location if available and lang is bn
                        const loc_bn = lang === 'bn' && service.office_info_bn?.locations ? service.office_info_bn.locations[index] : loc;
                        return (
                          <div key={index} className="p-3 md:p-4 bg-slate-50 rounded-lg">
                            <h4 className="font-semibold text-slate-800 text-sm md:text-base">{loc_bn}</h4>
                            <p className="text-blue-700 text-sm mt-1">
                              📞 {service.office_info?.contacts?.[index] || service.office_info?.contacts?.[0] || '02-55010001'}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <div className="p-4 bg-slate-50 rounded-lg text-center">
                        <p className="text-slate-500">{tt.noLoc}</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'related' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(service.related_services || []).map((rel, index) => {
                      // Try to find matching service by title
                      return (
                        <Link 
                          key={index} 
                          // Use category-based link since we don't have IDs
                          href={`/services?category=${service.category}`} 
                          className="p-3 border border-gray-200 rounded-lg hover:border-blue-700 hover:bg-blue-50 transition-colors"
                        >
                          <span className="text-slate-700 text-sm">
                            {lang === 'bn' && service.related_services_bn ? service.related_services_bn[index] : rel}
                          </span>
                          <span className="text-xs text-slate-400 block mt-1">🔗 {tt.related}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'legal' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3"><span className="text-xl">⚖️</span><h4 className="font-semibold text-slate-800">{tt.legal}</h4></div>
                      <p className="text-xs text-slate-500 mb-3">{tt.source}</p>
                      {(lang === 'en' ? service.legal_framework_en : service.legal_framework_bn)?.length > 0 ? (
                        <ul className="space-y-2">
                          {(lang === 'en' ? service.legal_framework_en : service.legal_framework_bn).map((act, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="text-blue-600 mt-1 shrink-0">📜</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500">{lang === 'en' ? 'Legal framework information not yet available for this service.' : 'এই পরিষেবার জন্য আইনি কাঠামোর তথ্য এখনও উপলব্ধ নয়।'}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-slate-800 mb-4 text-sm md:text-base">{tt.quickInfo}</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="text-slate-600 text-sm">{tt.fee}</span>
                  <span className="font-semibold text-slate-800">{service.fees === 0 ? tt.free : '৳' + service.fees}</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="text-slate-600 text-sm">{tt.processingTime}</span>
                  <span className="font-semibold text-slate-800">{service.processing_time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-sm">{tt.language}</span>
                  <div className="flex gap-1">
                    <span className={`px-2 py-0.5 text-xs rounded ${lang === 'en' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>EN</span>
                    <span className={`px-2 py-0.5 text-xs rounded ${lang === 'bn' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>BN</span>
                  </div>
                </div>
              </div>
              {service.is_premium ? (
                <>
                  <button 
                    onClick={() => window.location.href = '/premium'}
                    className="w-full mt-4 md:mt-6 px-4 py-2.5 md:py-3 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 transition-colors text-sm md:text-base"
                  >
                    💳 {tt.startAppPremium} (৳{service.fees})
                  </button>
                  <p className="text-xs text-slate-500 mt-2 text-center">{tt.startAppDesc}</p>
                </>
              ) : (
                <button 
                  onClick={() => alert('For this service, please visit the nearest government office with your documents. Use the "Offices" tab to find locations.')}
                  className="w-full mt-4 md:mt-6 px-4 py-2.5 md:py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors text-sm md:text-base"
                >
                  {tt.startAppFree}
                </button>
              )}
            </div>

            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-slate-800 mb-3 text-sm md:text-base">{tt.needHelp}</h3>
              <div className="space-y-2">
                <a href="tel:166001" className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <span>📞</span>
                  <span className="text-blue-700 text-sm font-medium">166001</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
