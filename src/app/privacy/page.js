'use client';

import { useState, useEffect } from 'react';

const translations = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: April 2026',
    infoCollect: 'Information We Collect',
    infoCollectDesc: 'GovGuide BD collects minimal personal information only when necessary to provide our services. We do not sell or share your data with third parties for marketing purposes.',
    howUse: 'How We Use Your Information',
    howUseList: ['To provide government service information', 'To improve our platform', 'To respond to your inquiries'],
    dataSecurity: 'Data Security',
    dataSecurityDesc: 'We implement appropriate security measures to protect your personal information. Your data is stored securely in encrypted databases.',
    cookies: 'Cookies',
    cookiesDesc: 'We use essential cookies to improve your experience. You can disable cookies in your browser settings.',
    changes: 'Changes to This Policy',
    changesDesc: 'We may update this policy periodically. Any changes will be posted on this page.',
    contactUs: 'Contact Us',
    contactUsDesc: 'If you have questions about this Privacy Policy, please contact us at support@govguide.bd',
  },
  bn: {
    title: 'গোপনীয়তা নীতি',
    updated: 'সর্বশেষ আপডেট: এপ্রিল ২০২৬',
    infoCollect: 'আমরা কোন তথ্য সংগ্রহ করি',
    infoCollectDesc: 'গভগাইড বিডি শুধুমাত্র প্রয়োজনে সামান্য ব্যক্তিগত তথ্য সংগ্রহ করে। আমরা আপনার তথ্য বিক্রি করি না।',
    howUse: 'কিভাবে তথ্য ব্যবহার করি',
    howUseList: ['সরকারি সেবার তথ্য দিতে', 'প্ল্যাটফর্ম উন্নত করতে', 'আপনার প্রশ্নের উত্তর দিতে'],
    dataSecurity: 'তথ্যের নিরাপত্তা',
    dataSecurityDesc: 'আমরা আপনার তথ্য সুরক্ষিত রাখি।',
    cookies: 'কুকিজ',
    cookiesDesc: 'আমরা প্রয়োজনীয় কুকিজ ব্যবহার করি।',
    changes: 'নীতির পরিবর্তন',
    changesDesc: 'আমরা এই নীতি পরিবর্তন করতে পারি।',
    contactUs: 'যোগাযোগ',
    contactUsDesc: 'প্রশ্ন থাকলে support@govguide.bd তে যোগাযোগ করুন।',
  }
};

export default function PrivacyPage() {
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
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{t.title}</h1>
          <p className="text-slate-600 text-sm md:text-base">{t.updated}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 prose prose-slate max-w-none space-y-6">
          <section>
            <h2>{t.infoCollect}</h2>
            <p>{t.infoCollectDesc}</p>
          </section>

          <section>
            <h2>{t.howUse}</h2>
            <ul>
              {t.howUseList.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h2>{t.dataSecurity}</h2>
            <p>{t.dataSecurityDesc}</p>
          </section>

          <section>
            <h2>{t.cookies}</h2>
            <p>{t.cookiesDesc}</p>
          </section>

          <section>
            <h2>{t.changes}</h2>
            <p>{t.changesDesc}</p>
          </section>

          <section>
            <h2>{t.contactUs}</h2>
            <p>{t.contactUsDesc}</p>
          </section>
        </div>
      </div>
    </div>
  );
}