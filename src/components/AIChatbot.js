'use client';

import { useState, useEffect } from 'react';

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setLang(localStorage.getItem('lang') || 'en');
    const handleLang = () => setLang(localStorage.getItem('lang') || 'en');
    window.addEventListener('lang-changed', handleLang);
    return () => window.removeEventListener('lang-changed', handleLang);
  }, []);

  const t = {
    en: { title: 'Ask AI', placeholder: 'Ask about government services...', ask: 'Ask', answering: 'Thinking...', intro: 'Hi! I can help you find government services, documents needed, fees, and more. Ask me anything!' },
    bn: { title: 'AI কে জিজ্ঞাসা', placeholder: 'সরকারি সেবা সম্পর্কে জানুন...', ask: 'জিজ্ঞাসা', answering: 'ভাবছি...', intro: 'হ্যাঁলো! আমি সরকারি সেবা, ডকুমেন্ট, ফি সম্পর্কে সাহায্য করতে পারি। জিজ্ঞাসা করুন!' }
  };

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    const userQ = question;
    setQuestion('');
    setLoading(true);
    setAnswer('');

    setHistory(prev => [...prev, { q: userQ, a: null, loading: true }]);

    try {
      const res = await fetch('/api/ai/search/smart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: userQ, lang })
      });
      
      const data = await res.json();
      
      let responseText = '';
      if (data.results && data.results.length > 0) {
        responseText = lang === 'bn' 
          ? "আপনার জন্য কয়েকটি সেবা পেয়েছি:\n\n"
          : "Found some services for you:\n\n";
        
        data.results.slice(0, 3).forEach((s, i) => {
          const title = lang === 'bn' && s.title_bn ? s.title_bn : s.title_en;
          responseText += (i + 1) + ". " + title + "\n";
          responseText += "   Fee: " + (s.fees === 0 ? 'Free' : 'Tk ' + s.fees) + " | Time: " + s.processing_time + "\n\n";
        });
        
        if (data.intent && data.intent !== 'fallback_search') {
          responseText += lang === 'bn'
            ? "(আরও সাহায্য লাগলে বলুন!)"
            : "(Need more help? Just ask!)";
        }
      } else {
        responseText = lang === 'bn'
          ? 'কোন সেবা পাওয়া যায়নি। আবার চেষ্টা করুন।'
          : 'No services found. Try different keywords.';
      }

      setAnswer(responseText);
      setHistory(prev => prev.map((item, i) => 
        i === prev.length - 1 ? { ...item, a: responseText, loading: false } : item
      ));
    } catch (err) {
      const errorMsg = lang === 'bn'
        ? 'সমস্যা হয়েছে। আবার চেষ্টা করুন।'
        : 'Error. Try again.';
      setAnswer(errorMsg);
      setHistory(prev => prev.map((item, i) => 
        i === prev.length - 1 ? { ...item, a: errorMsg, loading: false } : item
      ));
    }
    
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-blue-700 text-white rounded-full shadow-lg hover:bg-blue-800 transition-all flex items-center justify-center"
      >
        <span className="text-2xl">🤖</span>
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-80 md:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-blue-700 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <span className="font-semibold">{t[lang].title}</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white hover:text-gray-200">✕</button>
          </div>

          <div className="h-64 overflow-y-auto p-4 space-y-3">
            {history.length === 0 && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-slate-600">{t[lang].intro}</p>
              </div>
            )}
            
            {history.map((item, i) => (
              <div key={i}>
                <div className="bg-gray-100 p-2 rounded-lg text-sm">
                  <p className="font-medium">🧑 {item.q}</p>
                </div>
                {item.loading ? (
                  <div className="mt-2 p-2 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-600">{t[lang].answering}</p>
                  </div>
                ) : item.a && (
                  <div className="mt-2 p-2 bg-blue-50 rounded-lg text-sm whitespace-pre-wrap">
                    <p className="font-medium text-xs text-blue-600 mb-1">🤖 AI:</p>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                placeholder={t[lang].placeholder}
                className="flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:border-blue-700"
              />
              <button
                onClick={handleAsk}
                disabled={loading || !question.trim()}
                className="px-3 py-2 bg-blue-700 text-white rounded-lg disabled:opacity-50 text-sm"
              >
                {t[lang].ask}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
