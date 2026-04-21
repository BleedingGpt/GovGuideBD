'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState('en');
  const [checked, setChecked] = useState(false);

  // Check for user and language on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedLang = localStorage.getItem('lang') || 'en';
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLang(storedLang);
    setChecked(true);

    // Listen for auth changes
    const handleAuth = () => {
      const u = localStorage.getItem('user');
      setUser(u ? JSON.parse(u) : null);
    };
    window.addEventListener('auth-changed', handleAuth);

    // Listen for language changes  
    const handleLang = () => {
      const l = localStorage.getItem('lang') || 'en';
      setLang(l);
    };
    window.addEventListener('lang-changed', handleLang);
    window.addEventListener('storage', handleLang);

    return () => {
      window.removeEventListener('auth-changed', handleAuth);
      window.removeEventListener('lang-changed', handleLang);
      window.removeEventListener('storage', handleLang);
    };
  }, []);

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'bn' : 'en';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
    window.dispatchEvent(new Event('lang-changed'));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  const navLinks = [
    { href: '/', label: lang === 'en' ? 'Home' : 'হোম' },
    { href: '/services', label: lang === 'en' ? 'Services' : 'সেবাসমূহ' },
    { href: '/about', label: lang === 'en' ? 'About' : 'সন্বন্ধে' },
    { href: '/help', label: lang === 'en' ? 'Help' : 'সাহায্য' },
  ];

  if (!checked) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 md:px-4 h-14 md:h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-700 rounded-lg"></div>
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-3 md:px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs md:text-sm">G</span>
            </div>
            <span className="font-bold text-lg md:text-xl text-slate-800 hidden sm:block">GovGuide</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="text-sm text-slate-600 hover:text-blue-700 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions - Logged In */}
          {user ? (
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <button 
                onClick={toggleLang}
                className="px-2 py-1 text-sm text-slate-600 hover:text-blue-700 transition-colors"
              >
                {lang === 'en' ? '🇧🇩 বন' : '🇬🇧 EN'}
              </button>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">{user.name}</span>
                {user.subscription === 'premium' && (
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                    PREMIUM
                  </span>
                )}
              </div>
              <button 
                onClick={handleLogout}
                className="px-3 py-1.5 md:px-4 md:py-2 text-slate-600 text-sm hover:text-red-600"
              >
                {lang === 'en' ? 'Logout' : 'লগআউট'}
              </button>
              {user.role === 'admin' && (
                <Link 
                  href="/admin"
                  className="px-3 py-1.5 md:px-4 md:py-2 bg-purple-700 text-white text-sm rounded-lg hover:bg-purple-800"
                >
                  {lang === 'en' ? 'Admin' : 'অ্যাডমিন'}
                </Link>
              )}
            </div>
          ) : (
            /* Desktop Actions - Not Logged In */
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <button 
                onClick={toggleLang}
                className="px-2 py-1 text-sm text-slate-600 hover:text-blue-700 transition-colors"
              >
                {lang === 'en' ? '🇧🇩 বন' : '🇬🇧 EN'}
              </button>
              <Link
                href="/register"
                className="px-3 py-1.5 md:px-4 md:py-2 text-blue-700 text-sm font-medium hover:bg-blue-50 rounded-lg transition-colors"
              >
                {lang === 'en' ? 'Sign Up' : 'রেজিস্টার'}
              </Link>
              <Link
                href="/login"
                className="px-3 py-1.5 md:px-4 md:py-2 bg-blue-700 text-white text-sm rounded-lg hover:bg-blue-800 transition-colors"
              >
                {lang === 'en' ? 'Login' : 'লগইন'}
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100">
            {/* Links */}
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className="block px-3 py-2 text-sm text-slate-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Language Toggle */}
            <button 
              onClick={() => { toggleLang(); setIsMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-gray-50 rounded-lg"
            >
              {lang === 'en' ? '🌐 বাংলা' : '🌐 English'}
            </button>
            
            {/* Mobile - Logged In */}
            {user ? (
              <div className="mt-2 pt-2 border-t border-gray-100">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-slate-800">{user.name}</p>
                  {user.subscription === 'premium' && (
                    <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                      PREMIUM
                    </span>
                  )}
                </div>
                <button 
                  onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                >
                  {lang === 'en' ? 'Logout' : 'লগআউট'}
                </button>
                {user.role === 'admin' && (
                  <Link 
                    href="/admin"
                    className="block px-3 py-2 text-sm text-purple-700 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {lang === 'en' ? 'Admin Panel' : 'অ্যাডমিন প্যানেল'}
                  </Link>
                )}
              </div>
            ) : (
              /* Mobile - Not Logged In */
              <div className="mt-2 pt-2 border-t border-gray-100 flex flex-col gap-2">
                <Link 
                  href="/login"
                  className="block px-3 py-2 text-sm text-center text-slate-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {lang === 'en' ? 'Login' : 'লগইন'}
                </Link>
                <Link 
                  href="/register"
                  className="block px-3 py-2 text-sm text-center text-blue-700 border border-blue-700 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {lang === 'en' ? 'Sign Up' : 'রেজিস্টার'}
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}