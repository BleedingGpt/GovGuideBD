'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';

const serviceData = {
  '1': {
    title_en: 'New NID Registration',
    title_bn: 'নতুন এনআইডি নিবন্ধন',
    category: 'nid',
    description_en: 'Apply for a new National ID card (Smart Card) for Bangladeshi citizens aged 18 and above.',
    description_bn: '১৮ বছর বা তার বেশি বয়সী বাংলাদেশি নাগরিকদের জন্য নতুন জাতীয় পরিচয়পত্র (স্মার্ট কার্ড) এর জন্য আবেদন করুন।',
    documents: [
      'Birth certificate (Original + Copy)',
      'Parent\'s NID (Copy)',
      'Passport size photo (4 copies)',
      'Utility bill (Copy)',
      'Household certificate'
    ],
    documents_bn: [
      'জন্মনিবন্ধন সনদ (মূল + ফটোকপি)',
      'বাবার এনআইডি (ফটোকপি)',
      'পাসপোর্ট সাইজ ফটো (৪ কপি)',
      'ইউটিলিটি বিল (ফটোকপি)',
      'হাউজহোল্ড সার্টিফিকেট'
    ],
    fees: 345,
    processing_time: '30-45 days',
    offices: [
      { name: 'Election Commission Main Office', address: 'Keraniganj, Dhaka', phone: '02-55010001' },
      { name: 'Dhaka District Office', address: 'Dhaka', phone: '02-55010002' },
      { name: 'Gazipur Union Office', address: 'Gazipur Sadar', phone: '02-55010003' }
    ],
    related_services: ['NID Correction', 'NID Duplicate', 'NID Verification'],
    // Legal Information
    legal: {
      act_en: 'National ID Card Act, 2010',
      act_bn: 'জাতীয় পরিচয়পত্র আইন, ২০১০',
      rules_en: 'National ID Card Rules, 2012',
      rules_bn: 'জাতীয় পরিচয়পত্র বিধি, ২০১২',
      section_en: 'Sections 4 & 5 of the Act',
      section_bn: 'আইনের ধারা ৪ ও ৫',
      gazet_en: 'Gazette Notification No. মন্ত্রীসভা-২০১০',
      gazet_bn: 'গেজেট বিজ্ঞপ্তি নং মন্ত্রীসভা-২০১০'
    }
  }
};

export default function ServiceDetail() {
  const params = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('docs');

  useEffect(() => {
    setTimeout(() => {
      setService(serviceData['1'] || serviceData['1']);
      setLoading(false);
    }, 500);
  }, [params.id]);

  useEffect(() => {
    if (!loading && service) {
      gsap.fromTo('.service-content',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [loading, service]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading service...</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-xl font-bold text-slate-800 mb-2">Service Not Found</h1>
          <p className="text-slate-600 mb-4">The service you're looking for doesn't exist.</p>
          <Link href="/" className="text-blue-700 hover:underline">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-xs md:text-sm overflow-x-auto">
          <Link href="/" className="text-slate-500 hover:text-blue-700 whitespace-nowrap">Home</Link>
          <span className="text-slate-400">/</span>
          <Link href="/services" className="text-slate-500 hover:text-blue-700 whitespace-nowrap">Services</Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-700 truncate">{service.title_en}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <div className="service-content grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl md:text-3xl">🪪</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-xl md:text-2xl font-bold text-slate-800 truncate">
                    {service.title_en}
                  </h1>
                  <p className="text-slate-600 text-sm md:text-base mt-1">
                    {service.title_bn}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {service.category.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-500">Updated: Jan 2026</span>
                  </div>
                </div>
              </div>
              
              <p className="text-slate-600 mt-4 md:mt-6 text-sm md:text-base leading-relaxed">
                {service.description_en}
              </p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Tab Buttons */}
              <div className="flex overflow-x-auto border-b border-gray-100">
                <button
                  onClick={() => setActiveTab('docs')}
                  className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'docs' 
                      ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' 
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  📋 Documents
                </button>
                <button
                  onClick={() => setActiveTab('offices')}
                  className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'offices' 
                      ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' 
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  �� Offices
                </button>
                <button
                  onClick={() => setActiveTab('related')}
                  className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'related' 
                      ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' 
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  🔗 Related
                </button>
                <button
                  onClick={() => setActiveTab('legal')}
                  className={`flex-1 min-w-max px-3 md:px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'legal' 
                      ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50/50' 
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  ⚖️ Legal
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 md:p-6">
                {activeTab === 'docs' && (
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-3 md:mb-4 text-sm md:text-base">
                      Required Documents
                    </h3>
                    <ul className="space-y-2 md:space-y-3">
                      {service.documents.map((doc, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-5 h-5 mt-0.5 md:mt-1 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </span>
                          <span className="text-slate-700 text-sm md:text-base">{doc}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <p className="text-amber-800 text-xs md:text-sm">
                        ⚠️ All documents must be original. Bring originals for verification.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'offices' && (
                  <div className="space-y-3 md:space-y-4">
                    {service.offices.map((office, index) => (
                      <div key={index} className="p-3 md:p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-semibold text-slate-800 text-sm md:text-base">
                          {office.name}
                        </h4>
                        <p className="text-slate-600 text-sm mt-1">{office.address}</p>
                        <p className="text-blue-700 text-sm mt-1">📞 {office.phone}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'related' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.related_services.map((related, index) => (
                      <Link
                        key={index}
                        href={`/service/${index + 2}`}
                        className="p-3 border border-gray-200 rounded-lg hover:border-blue-700 hover:bg-blue-50 transition-colors"
                      >
                        <span className="text-slate-700 text-sm">{related}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {activeTab === 'legal' && service.legal && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">⚖️</span>
                        <h4 className="font-semibold text-slate-800">Legal Framework</h4>
                      </div>
                      
                      {/* Act - English */}
                      <div className="mb-4">
                        <p className="text-xs text-slate-500 uppercase font-medium mb-1">Act / Law</p>
                        <p className="text-slate-800 font-medium">{service.legal.act_en}</p>
                        <p className="text-slate-600 text-sm mt-1">{service.legal.act_bn}</p>
                      </div>
                      
                      {/* Rules */}
                      <div className="mb-4">
                        <p className="text-xs text-slate-500 uppercase font-medium mb-1">Rules</p>
                        <p className="text-slate-800 font-medium">{service.legal.rules_en}</p>
                        <p className="text-slate-600 text-sm mt-1">{service.legal.rules_bn}</p>
                      </div>
                      
                      {/* Section */}
                      <div className="mb-4">
                        <p className="text-xs text-slate-500 uppercase font-medium mb-1">Relevant Section</p>
                        <p className="text-slate-800 font-medium">{service.legal.section_en}</p>
                        <p className="text-slate-600 text-sm mt-1">{service.legal.section_bn}</p>
                      </div>
                      
                      {/* Gazette */}
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-medium mb-1">Gazette</p>
                        <p className="text-slate-800 font-medium">{service.legal.gazet_en}</p>
                        <p className="text-slate-600 text-sm mt-1">{service.legal.gazet_bn}</p>
                      </div>
                    </div>
                    
                    <p className="text-xs text-slate-500">
                      Source: Bangladesh Election Commission | Last updated: January 2026
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Info Card */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-slate-800 mb-4 text-sm md:text-base">Quick Info</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="text-slate-600 text-sm">Fee</span>
                  <span className="font-semibold text-slate-800">৳{service.fees}</span>
                </div>
                
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="text-slate-600 text-sm">Processing Time</span>
                  <span className="font-semibold text-slate-800">{service.processing_time}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-sm">Language</span>
                  <div className="flex gap-1">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">EN</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">BN</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-4 md:mt-6 px-4 py-2.5 md:py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors text-sm md:text-base">
                Start Application
              </button>
            </div>

            {/* Help Card */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-slate-800 mb-3 text-sm md:text-base">Need Help?</h3>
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