'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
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

  const t = {
    en: {
      title: 'Ask AI',
      placeholder: 'Ask about government services...',
      ask: 'Ask',
      answering: 'Thinking...',
      intro: 'Hi! I can guide you step-by-step through government services. Try asking: "How do I get NID?" or "Passport application steps"',
      steps: 'Steps',
      viewService: 'View Full Guide →',
      noResults: 'No services found. Try different keywords.',
      error: 'Error. Try again.',
      procedure: 'Procedure',
      step: 'Step'
    },
    bn: {
      title: 'AI কে জিজ্ঞাসা',
      placeholder: 'সরকারি সেবা সম্পর্কে জানুন...',
      ask: 'জিজ্ঞাসা',
      answering: 'ভাবছি...',
      intro: 'হাই! আমি সরকারি সেবার জন্য ধাপে ধাপে গাইড দিতে পারি। জিজ্ঞাসা করুন: "এনআইডি কিভাবে পাব?" বা "পাসপোর্ট আবেদনের ধাপ"',
      steps: 'ধাপ',
      viewService: 'সম্পূর্ণ গাইড দেখুন →',
      noResults: 'কোন সেবা পাওয়া যায়নি। ভিন্ন শব্দ ব্যবহার করে দেখুন।',
      error: 'সমস্যা হয়েছে। আবার চেষ্টা করুন।',
      procedure: 'পদ্ধতি',
      step: 'ধাপ'
    }
  };

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    const userQ = question;
    setQuestion('');
    setLoading(true);

    setHistory(prev => [...prev, { q: userQ, a: null, loading: true }]);

    try {
      // Step 1: Find matching service via AI search
      const res = await fetch('/api/ai/search/smart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: userQ, lang })
      });
      
      const data = await res.json();
      let responseText = '';
      let matchedService = null;

      if (data.results && data.results.length > 0) {
        // Step 2: Fetch full service detail (includes procedure)
        const serviceId = data.results[0]._id;
        const detailRes = await fetch(`/api/services`);
        const allServices = await detailRes.json();
        matchedService = allServices.find(s => s._id === serviceId) || data.results[0];

        const hasProcedure = matchedService.procedure_en && matchedService.procedure_en.length > 0;
        const title = lang === 'bn' && matchedService.title_bn ? matchedService.title_bn : matchedService.title_en;
        const fee = matchedService.fees === 0 ? (lang === 'bn' ? 'বিনামূল্যে' : 'Free') : 'Tk ' + matchedService.fees;
        
        // Check if user is asking about documents/photos/requirements
        const docQuery = userQ.toLowerCase();
        const docKeywords = ['photo', 'photos', 'document', 'documents', 'need', 'require', 'required', 'requirement', 'requirements', 'list', 'what', 'ছবি', 'ডকুমেন্ট', 'প্রয়োজন', 'কি লাগে', 'দরকার', 'তালিকা'];
        const askingAboutDocs = docKeywords.some(kw => docQuery.includes(kw));
        
        if (hasProcedure) {
          const steps = lang === 'bn' && matchedService.procedure_bn?.length
            ? matchedService.procedure_bn
            : matchedService.procedure_en;
          
          const maxSteps = Math.min(steps.length, 3);
          
          responseText = `🎯 **${title}**\n\n`;

          // If asking about docs, show the required documents list FIRST
          if (askingAboutDocs && matchedService.documents?.length) {
            const docs = lang === 'bn' && matchedService.documents_bn?.length
              ? matchedService.documents_bn
              : matchedService.documents;
            responseText += `📋 **${lang === 'bn' ? 'প্রয়োজনীয় ডকুমেন্ট' : 'Required Documents'}:**\n`;
            docs.forEach(doc => { responseText += `• ${doc}\n`; });
            responseText += `\n`;
          }
          
          responseText += `**${t[lang].procedure}:**\n\n`;
          for (let i = 0; i < maxSteps; i++) {
            const stepNum = i + 1;
            responseText += `**${t[lang].step} ${stepNum}:** ${steps[i]}\n\n`;
          }

          if (steps.length > 3) {
            responseText += lang === 'bn'
              ? `✨ *আরও ${steps.length - 3}টি ধাপ বাকি রয়েছে*\n`
              : `✨ *${steps.length - 3} more steps remaining*\n`;
          }

          responseText += `\n💰 **${lang === 'bn' ? 'ফি' : 'Fee'}:** ${fee} | ⏱ **${lang === 'bn' ? 'সময়' : 'Time'}:** ${matchedService.processing_time}`;
        } else {
          // Fallback: show basic info
          responseText = lang === 'bn'
            ? `🎯 **${title}**\n\n💰 ফি: ${fee}\n⏱ সময়: ${matchedService.processing_time}\n📋 ডকুমেন্ট: ${matchedService.documents?.slice(0, 3).join(', ')}...`
            : `🎯 **${title}**\n\n💰 Fee: ${fee}\n⏱ Time: ${matchedService.processing_time}\n📋 Documents: ${matchedService.documents?.slice(0, 3).join(', ')}...`;
        }
      } else {
        responseText = t[lang].noResults;
      }

      setHistory(prev => prev.map((item, i) => 
        i === prev.length - 1 ? { 
          q: item.q, 
          a: responseText, 
          loading: false, 
          service: matchedService 
        } : item
      ));
    } catch (err) {
      setHistory(prev => prev.map((item, i) => 
        i === prev.length - 1 ? { ...item, a: t[lang].error, loading: false } : item
      ));
    }
    
    setLoading(false);
  };

  return (
    <>
      {/* FAB Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-blue-700 text-white rounded-full shadow-lg hover:bg-blue-800 transition-all flex items-center justify-center hover:scale-105 active:scale-95"
      >
        <span className="text-2xl">🤖</span>
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-80 md:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <div>
                <span className="font-semibold text-sm">{t[lang].title}</span>
                <span className="block text-[10px] text-blue-200">GovGuide BD Assistant</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white text-lg">✕</button>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {history.length === 0 && (
              <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg">
                <p className="text-sm text-slate-700">{t[lang].intro}</p>
              </div>
            )}
            
            {history.map((item, i) => (
              <div key={i}>
                {/* User message */}
                <div className="flex justify-end mb-2">
                  <div className="bg-blue-700 text-white px-3 py-2 rounded-2xl rounded-br-sm max-w-[80%]">
                    <p className="text-sm">{item.q}</p>
                  </div>
                </div>

                {/* AI response */}
                {item.loading ? (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 px-3 py-2 rounded-2xl rounded-bl-sm">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                      </div>
                    </div>
                  </div>
                ) : item.a && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 px-3 py-2 rounded-2xl rounded-bl-sm max-w-[90%]">
                      <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{item.a}</p>
                      {item.service && (
                        <Link
                          href={`/service/${item.service._id}`}
                          className="inline-block mt-2 text-xs text-blue-700 font-medium hover:underline"
                        >
                          {t[lang].viewService} →
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-100 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                placeholder={t[lang].placeholder}
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition-colors"
              />
              <button
                onClick={handleAsk}
                disabled={loading || !question.trim()}
                className="px-4 py-2 bg-blue-700 text-white rounded-lg disabled:opacity-50 text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                {loading ? '...' : t[lang].ask}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
