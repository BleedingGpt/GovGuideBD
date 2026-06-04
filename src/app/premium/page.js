'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const premiumServices = [
  { id: 1, title_en: 'NID Rejection Avoidance Guide', title_bn: 'এনআইডি প্রত্যাখ্যান এড়ানোর গাইড', desc_en: 'Complete guide to avoid common NID application rejections', desc_bn: 'এনআইডি আবেদন প্রত্যাখ্যান এড়ানোর সম্পূর্ণ গাইড', price: 199, original: 499 },
  { id: 2, title_en: 'Passport Fast Track Guide', title_bn: 'পাসপোর্ট ফাস্ট ট্র্যাক গাইড', desc_en: 'Get your passport in 7 days with this step-by-step guide', desc_bn: 'এই গাইড দিয়ে ৭ দিনে পাসপোর্ট পান', price: 349, original: 699 },
  { id: 3, title_en: 'Business Registration Bundle', title_bn: 'ব্যবসা নিবন্ধন বান্ডেল', desc_en: 'Trade license, TIN, and company registration in one package', desc_bn: 'ট্রেড লাইসেন্স, টিন এবং কোম্পানি নিবন্ধন এক প্যাকেজে', price: 799, original: 1499 },
  { id: 4, title_en: 'Land Document Verification Guide', title_bn: 'জমি ডকুমেন্ট যাচাই গাইড', desc_en: 'How to verify land documents before buying', desc_bn: 'জমি কেনার আগে ডকুমেন্ট যাচাই কিভাবে করবেন', price: 299, original: 599 },
  { id: 5, title_en: 'Marriage Certificate Quick Guide', title_bn: 'বিবাহ সনদ দ্রুত গাইড', desc_en: 'Get your marriage certificate without hassle', desc_bn: 'সহজে বিবাহ সনদ পান', price: 149, original: 349 },
  { id: 6, title_en: 'Driving License Complete Guide', title_bn: 'ড্রাইভিং লাইসেন্স সম্পূর্ণ গাইড', desc_en: 'Everything you need to know about driving license', desc_bn: 'ড্রাইভিং লাইসেন্স সম্পর্কে সব কিছু', price: 249, original: 499 },
];

const translations = {
  en: { title: 'Premium Guides', subtitle: 'Get exclusive guides to make your government service experience smoother', premium: 'Premium', secure: 'Secure Payment', instant: 'Instant Access', paymentTitle: 'Payment Methods', paymentDesc: 'Payment integration coming soon! For now, contact us at support@govguide.bd to purchase premium guides.' },
  bn: { title: 'প্রিমিয়াম গাইড', subtitle: 'সরকারি সেবা সহজে পেতে এক্সক্লুসিভ গাইড নিন', premium: 'প্রিমিয়াম', secure: 'নিরাপদ পেমেন্ট', instant: 'তাৎক্ষণিক অ্যাক্সেস', paymentTitle: 'পেমেন্ট মেথড', paymentDesc: 'পেমেন্ট শীঘ্রই! এখন support@govguide.bd তে যোগাযোগ করুন।' }
};

export default function PremiumPage() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en';
    }
    return 'en';
  });
  const [purchased, setPurchased] = useState([]);

  useEffect(() => {
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  const handleBuy = (id) => {
    alert('Payment integration coming soon! Contact: support@govguide.bd');
  };

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t.title}</h1>
          <p className="text-blue-100 text-lg mb-6">{t.subtitle}</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="bg-amber-500 text-white px-3 py-1 rounded-full font-medium">⭐ {t.premium}</span>
            <span>🔒 {t.secure}</span>
            <span>📱 {t.instant}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumServices.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-1 rounded">⭐ {t.premium}</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-slate-800">৳{item.price}</span>
                    <span className="text-sm text-slate-400 line-through ml-2">৳{item.original}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{lang === 'bn' ? item.title_bn : item.title_en}</h3>
                <p className="text-slate-500 text-sm mb-4">{lang === 'bn' ? item.desc_bn : item.desc_en}</p>
                <button
                  onClick={() => handleBuy(item.id)}
                  className="w-full py-2.5 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors"
                >
                  {lang === 'bn' ? 'কিনুন' : 'Buy Now'}
                </button>
              </div>
              <div className="bg-slate-50 px-6 py-3 border-t border-gray-100">
                <p className="text-xs text-slate-500">📱 {t.instant}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-xl border border-gray-100 p-6 md:p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">{t.paymentTitle}</h2>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-slate-600">bKash</div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-slate-600">Nagad</div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-slate-600">Rocket</div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-slate-600">Card Payment</div>
          </div>
          <p className="text-sm text-slate-500">💳 {t.paymentDesc}</p>
        </div>
      </div>
    </div>
  );
}