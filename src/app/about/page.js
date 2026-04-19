'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '500+', label: 'Services', label_bn: 'সেবা' },
  { value: '64', label: 'Districts', label_bn: 'জেলা' },
  { value: '24/7', label: 'Available', label_bn: 'উপলব্ধ' },
  { value: 'Free', label: 'To Use', label_bn: 'ব্যবহার' }
];

const features = [
  {
    icon: '🔍',
    title_en: 'Smart Search',
    title_bn: 'স্মার্ট সার্চ',
    desc_en: 'Find services instantly with AI-powered search',
    desc_bn: 'AI-চালিত সার্চ দিয়ে সেবা খুঁজুন'
  },
  {
    icon: '📱',
    title_en: 'Mobile Friendly',
    title_bn: 'মোবাইল ফ্রেন্ডলি',
    desc_en: 'Access from any device, anywhere',
    desc_bn: 'যেকোনো ডিভাইস থেকে অ্যাক্সেস করুন'
  },
  {
    icon: '🌐',
    title_en: 'Bilingual',
    title_bn: 'দ্বিভাষী',
    desc_en: 'Information in English and Bengali',
    desc_bn: 'ইংরেজি ও বাংলায় তথ্য'
  },
  {
    icon: '⚡',
    title_en: 'Quick Info',
    title_bn: 'দ্রুত তথ্য',
    desc_en: 'Documents, fees, processing time at a glance',
    desc_bn: 'ডকুমেন্ট, ফি, প্রসেসিং টাইম এক ঝলকে'
  }
];

const team = [
  { role: 'Development', name: 'GovGuide BD Team' },
  { role: 'Design', name: 'Open Source Community' },
  { role: 'Data', name: 'Bangladesh Government' }
];

export default function AboutPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );
      gsap.fromTo('.about-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.about-grid', start: 'top 80%' }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      {/* Hero */}
      <section className="about-hero bg-white border-b border-gray-100 px-3 md:px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-blue-700 font-medium">About GovGuide BD</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
            Your One-Stop Platform for
            <span className="block text-blue-700">Bangladesh Government Services</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            GovGuide helps Bangladeshi citizens find all government services in one place. 
            Simple, fast, and reliable information about NID, Passport, Land, Business, 
            and more.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 md:py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-3 md:px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4">
                <div className="text-2xl md:text-4xl font-bold text-blue-700">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
                <div className="text-xs text-slate-500 hidden md:block">{stat.label_bn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 md:py-16 px-3 md:px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-8">
            Our Mission
          </h2>
          
          <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="font-semibold text-slate-800 mb-2">Simplify Access</h3>
              <p className="text-slate-600 text-sm">
                Make government services easy to find and understand for every Bangladeshi citizen.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">💡</div>
              <h3 className="font-semibold text-slate-800 mb-2">Reduce Hassle</h3>
              <p className="text-slate-600 text-sm">
                Save time by knowing exactly what documents you need before visiting an office.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="font-semibold text-slate-800 mb-2">Keep Updated</h3>
              <p className="text-slate-600 text-sm">
                Stay informed about processing times, fees, and requirements.
              </p>
            </div>
            
            {/* Card 4 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">🌍</div>
              <h3 className="font-semibold text-slate-800 mb-2">Everyone Welcome</h3>
              <p className="text-slate-600 text-sm">
                Available in both English and Bengali for all citizens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 bg-white px-3 md:px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-8">
            What We Offer
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-50 rounded-xl md:rounded-2xl p-6 text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-slate-800 mb-2">{feature.title_en}</h3>
                <p className="text-slate-600 text-sm">{feature.desc_en}</p>
                <p className="text-slate-500 text-xs mt-1">{feature.desc_bn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12 md:py-16 px-3 md:px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            Get in Touch
          </h2>
          <p className="text-slate-600 mb-8">
            Have questions or suggestions? We'd love to hear from you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="mailto:support@govguide.bd"
              className="px-6 py-3 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors"
            >
              📧 Email Support
            </Link>
            <a 
              href="tel:166001"
              className="px-6 py-3 bg-white border-2 border-blue-700 text-blue-700 font-medium rounded-xl hover:bg-blue-700 hover:text-white transition-colors"
            >
              📞 Call 166001
            </a>
          </div>
          
          <div className="mt-12 p-6 bg-slate-100 rounded-xl">
            <h3 className="font-semibold text-slate-800 mb-4">Disclaimer</h3>
            <p className="text-slate-600 text-sm">
              GovGuide BD is an unofficial platform that provides information about government services. 
              For official services, please visit the respective government office websites. 
              Information on this platform is for reference only and may change without notice.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-blue-700 px-3 md:px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Find Your Service?
          </h2>
          <p className="text-blue-100 mb-6">
            Browse hundreds of government services in one place.
          </p>
          <Link 
            href="/services"
            className="inline-block px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Browse Services
          </Link>
        </div>
      </section>
    </div>
  );
}