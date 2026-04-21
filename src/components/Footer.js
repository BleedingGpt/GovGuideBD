'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setLang(localStorage.getItem('lang') || 'en');
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = {
    en: {
      brand: 'GovGuide', tagline: 'Your one-stop platform for Bangladesh government services.',
      services: 'Services', about: 'About Us', contact: 'Contact', help: 'Help Center', privacy: 'Privacy Policy',
      rights: 'All rights reserved.', made: 'Made with'
    },
    bn: {
      brand: 'গভগাইড', tagline: 'বাংলাদেশ সরকারি সেবার একটি প্ল্যাটফর্ম।',
      services: 'সেবাসমূহ', about: 'সন্বন্ধে', contact: 'যোগাযোগ', help: 'সাহায্য কেন্দ্র', privacy: 'গোপনীয়তা নীতি',
      rights: 'সর্বস্বত্ব সংরক্ষিত।', made: 'তৈরি'
    }
  };

  const tt = t[lang] || t.en;

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="font-bold text-xl text-white">{tt.brand}</span>
            </div>
            <p className="text-slate-400 max-w-md mb-4">{tt.tagline}</p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"><span className="text-xl">📘</span></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"><span className="text-xl">📸</span></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"><span className="text-xl">✉️</span></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">{tt.services}</h4>
            <ul className="space-y-2">
              <li><Link href="/services?category=nid" className="hover:text-blue-400 transition-colors">{lang === 'bn' ? 'এনআইডি' : 'National ID (NID)'}</Link></li>
              <li><Link href="/services?category=passport" className="hover:text-blue-400 transition-colors">{lang === 'bn' ? 'পাসপোর্ট' : 'Passport'}</Link></li>
              <li><Link href="/services?category=land" className="hover:text-blue-400 transition-colors">{lang === 'bn' ? 'জমি ও সম্পত্তি' : 'Land & Property'}</Link></li>
              <li><Link href="/services?category=business" className="hover:text-blue-400 transition-colors">{lang === 'bn' ? 'ব্যবসা' : 'Business'}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">{lang === 'bn' ? 'সাহায্য' : 'Support'}</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">{tt.about}</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">{tt.contact}</Link></li>
              <li><Link href="/help" className="hover:text-blue-400 transition-colors">{tt.help}</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">{tt.privacy}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-500 text-sm">© 2026 GovGuide BD. {tt.rights}</p>
          <p className="text-slate-500 text-sm mt-2 md:mt-0">{tt.made} with ❤️ for Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
