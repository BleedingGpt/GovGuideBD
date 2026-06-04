'use client';

import { useState, useEffect } from 'react';

const translations = {
  en: {
    title: 'Contact Us',
    subtitle: "Have questions? We'd love to hear from you.",
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'your@email.com',
    message: 'Message',
    messagePlaceholder: 'How can we help?',
    send: 'Send Message',
    sentTitle: 'Message Sent!',
    sentDesc: "We'll get back to you soon.",
    backHome: 'Back to Home',
    orReach: 'Other ways to reach us:',
    emailLabel: 'Email:',
    phoneLabel: 'Phone:',
  },
  bn: {
    title: 'যোগাযোগ',
    subtitle: 'প্রশ্ন থাকলে আমাদের জানান।',
    name: 'নাম',
    namePlaceholder: 'আপনার নাম',
    email: 'ইমেইল',
    emailPlaceholder: 'your@email.com',
    message: 'বার্তা',
    messagePlaceholder: 'আমরা কীভারে সাহায্য করতে পারি?',
    send: 'বার্তা পাঠান',
    sentTitle: 'বার্তা পাঠানো হয়েছে!',
    sentDesc: 'আমরা শীঘ্রই যোগাযোগ করব।',
    backHome: 'হোমে ফিরুন',
    orReach: 'যোগাযোগের অন্য উপায়:',
    emailLabel: 'ইমেইল:',
    phoneLabel: 'ফোন:',
  }
};

export default function ContactPage() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en';
    }
    return 'en';
  });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = translations[lang] || translations.en;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-14 md:pt-16 bg-slate-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 max-w-md mx-4 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">{t.sentTitle}</h2>
          <p className="text-slate-600 mb-4">{t.sentDesc}</p>
          <a href="/" className="text-blue-700 hover:underline">{t.backHome}</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-3 md:px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{t.title}</h1>
          <p className="text-slate-600 text-sm md:text-base">{t.subtitle}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.name}</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700"
                placeholder={t.namePlaceholder}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.email}</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700"
                placeholder={t.emailPlaceholder}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.message}</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700"
                placeholder={t.messagePlaceholder}
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors"
            >
              {t.send}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <h3 className="font-semibold text-slate-800 mb-3">{t.orReach}</h3>
            <div className="space-y-2 text-slate-600">
              <p>📧 {t.emailLabel} support@govguide.bd</p>
              <p>📞 {t.phoneLabel} 166001</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}