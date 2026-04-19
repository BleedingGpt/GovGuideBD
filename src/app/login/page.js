'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [lang, setLang] = useState('en');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        setLoading(false);
        return;
      }

      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('lang', lang);
      window.dispatchEvent(new Event('auth-changed'));
      window.dispatchEvent(new Event('lang-changed'));
      
      if (data.user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      setError('Something went wrong. Try again.');
    }
    
    setLoading(false);
  };

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'bn' : 'en';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
    window.dispatchEvent(new Event('lang-changed'));
  };

  const t = {
    en: {
      welcome: 'Welcome Back',
      subtitle: 'Sign in to access your account',
      email: 'Email',
      emailPlaceholder: 'your@email.com',
      password: 'Password',
      passwordPlaceholder: '••••••••',
      remember: 'Remember me',
      forgot: 'Forgot password?',
      signIn: 'Sign In',
      signingIn: 'Signing in...',
      noAccount: "Don't have an account?",
      register: 'Register',
      demo: 'Demo (for testing):',
      demoEmail: 'admin@govguide.bd',
      demoPass: 'admin123'
    },
    bn: {
      welcome: 'স্বাগতম',
      subtitle: 'আপনার অ্যাকাউন্টে প্রবেশ করুন',
      email: 'ইমেইল',
      emailPlaceholder: 'your@email.com',
      password: 'পাসওয়ার্ড',
      passwordPlaceholder: '••••••••',
      remember: 'মনে রাখুন',
      forgot: 'পাসওয়ার্ড ভুলে গেছেন?',
      signIn: 'সাইন ইন',
      signingIn: 'সাইন ইন হচ্ছে...',
      noAccount: 'কোনো অ্যাকাউন্ট নেই?',
      register: 'রেজিস্টার',
      demo: 'ডেমো (পরীক্ষার জন্য):',
      demoEmail: 'admin@govguide.bd',
      demoPass: 'admin123'
    }
  };

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Language Toggle */}
        <div className="text-right mb-4">
          <button
            onClick={toggleLang}
            className="px-3 py-1 text-sm bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            {lang === 'en' ? '🇧🇩 বাংলা' : '🇬🇧 English'}
          </button>
        </div>

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="font-bold text-2xl text-slate-800">GovGuide</span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">{t[lang].welcome}</h1>
          <p className="text-slate-600 mb-6">{t[lang].subtitle}</p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t[lang].email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t[lang].emailPlaceholder}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700 transition-colors"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-slate-700 mb-1">{t[lang].password}</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t[lang].passwordPlaceholder}
                required
                className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-slate-600">{t[lang].remember}</span>
              </label>
              <a href="#" className="text-blue-700 hover:underline">{t[lang].forgot}</a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors disabled:opacity-50"
            >
              {loading ? t[lang].signingIn : t[lang].signIn}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-slate-600 mt-6">
            {t[lang].noAccount}{' '}
            <Link href="/register" className="text-blue-700 font-medium hover:underline">
              {t[lang].register}
            </Link>
          </p>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-800 font-medium mb-2">{t[lang].demo}</p>
          <p className="text-sm text-blue-700">{t[lang].email}: {t[lang].demoEmail}</p>
          <p className="text-sm text-blue-700">{t[lang].password}: {t[lang].demoPass}</p>
        </div>
      </div>
    </div>
  );
}