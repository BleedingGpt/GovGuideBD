'use client';

import { useState, useEffect } from 'react';

const faqs = [
  {
    q_en: 'How do I find a government service?', q_bn: 'কিভাবে সরকারি সেবা খুঁজে পাব?',
    a_en: 'Use the search bar on the homepage or browse by category.', a_bn: 'হোমপেজের সার্চ বার ব্যবহার করুন বা ক্যাটেগরি অনুযায়ী ব্রাউজ করুন।'
  },
  {
    q_en: 'Is GovGuide BD free to use?', q_bn: 'গভগাইড বিডি বিনামূল্যে ব্যবহার করা যায়?',
    a_en: 'Yes! GovGuide BD is completely free.', a_bn: 'হ্যাঁ! গভগাইড বিডি সম্পূর্ণ বিনামূল্যে।'
  },
  {
    q_en: 'How accurate is the information?', q_bn: 'তথ্য কতটা সঠিক?',
    a_en: 'We strive to keep info updated, but verify with official offices before visiting.', a_bn: 'আমরা তথ্য আপডেট রাখার চেষ্টা করি, তবে যাওয়ার আগে অফিসিয়াল অফিসে যাচাই করুন।'
  },
  {
    q_en: 'Can I apply for services through GovGuide?', q_bn: 'গভগাইড এর মাধ্যমে আবেদন করতে পারি?',
    a_en: 'GovGuide provides information only. For applications, visit the office.', a_bn: 'গভগাইড শুধু তথ্য প্রদান করে। আবেদনের জন্য অফিসে যান।'
  },
  {
    q_en: 'How do I report incorrect information?', q_bn: 'ভুল তথ্য রিপোর্ট কিভাবে করব?',
    a_en: 'Use Contact Us page to report errors.', a_bn: 'যোগাযোগ পেজে গিয়ে রিপোর্ট করুন।'
  },
  {
    q_en: 'Is the site available in Bengali?', q_bn: 'সাইট বাংলায় পাওয়া যায়?',
    a_en: 'Yes! Toggle language in navbar.', a_bn: 'হ্যাঁ! ন্যাভবারে ভাষা টগল করুন।'
  },
];

const translations = {
  en: { title: 'Help Center', subtitle: 'Frequently asked questions', stillNeed: 'Still need help?', contact: 'Contact Us' },
  bn: { title: 'সাহায্য কেন্দ্র', subtitle: 'সচরাচর জিজ্ঞাসা', stillNeed: 'এখনও সাহায্য দরকার?', contact: 'যোগাযোগ করুন' }
};

export default function HelpPage() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en';
    }
    return 'en';
  });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{t.title}</h1>
          <p className="text-slate-600 text-sm md:text-base">{t.subtitle}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between"
              >
                <span className="font-medium text-slate-800">{lang === 'bn' ? faq.q_bn : faq.q_en}</span>
                <span className="text-slate-400 text-2xl">{openFaq === index ? '−' : '+'}</span>
              </button>
              {openFaq === index && (
                <div className="px-6 pb-4 text-slate-600">
                  {lang === 'bn' ? faq.a_bn : faq.a_en}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 rounded-xl p-6">
          <h2 className="font-semibold text-slate-800 mb-2">{t.stillNeed}</h2>
          <p className="text-slate-600 mb-4">আমরা শীঘ্রই যোগাযোগ করব।</p>
          <a href="/contact" className="inline-block px-6 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800">
            {t.contact}
          </a>
        </div>
      </div>
    </div>
  );
}