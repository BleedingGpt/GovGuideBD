'use client';
import { useState, useEffect } from 'react';

export default function DocumentChecklist({ service, lang }) {
  const [checked, setChecked] = useState([]);
  const storageKey = `doc-checklist-${service._id}`;

  const docs = lang === 'bn' && service.documents_bn ? service.documents_bn : (service.documents || []);

  // Load saved state on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setChecked(JSON.parse(saved));
    } catch (e) { /* ignore */ }
  }, [storageKey]);

  const toggle = (index) => {
    const next = checked.includes(index)
      ? checked.filter(i => i !== index)
      : [...checked, index];
    setChecked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch (e) { /* ignore */ }
  };

  if (docs.length === 0) return null;

  const progress = docs.length > 0 ? Math.round((checked.length / docs.length) * 100) : 0;
  const allDone = checked.length === docs.length;

  const t = {
    en: {
      title: 'Your Document Checklist',
      subtitle: 'Check off documents as you collect them — progress saves automatically',
      itemsCollected: `${checked.length} / ${docs.length} collected`,
      note: 'All documents must be originals. Bring originals + photocopies for verification.',
      allDone: '✅ All documents collected! You\'re ready to apply.',
      reset: 'Reset'
    },
    bn: {
      title: 'আপনার ডকুমেন্ট চেকলিস্ট',
      subtitle: 'ডকুমেন্ট সংগ্রহ করার সাথে সাথে টিক দিন — অগ্রগতি স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়',
      itemsCollected: `${checked.length} / ${docs.length} সংগ্রহ করা হয়েছে`,
      note: 'সব ডকুমেন্টের মূল কপি + ফটোকপি আনতে হবে।',
      allDone: '✅ সব ডকুমেন্ট সংগ্রহ করা হয়েছে! আপনি আবেদনের জন্য প্রস্তুত।',
      reset: 'রিসেট'
    }
  };

  const tt = t[lang] || t.en;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-800 text-sm md:text-base">
            ✓ {tt.title}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{tt.subtitle}</p>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${
          allDone ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
        }`}>
          {tt.itemsCollected}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-slate-100 rounded-full mb-4 overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${
            allDone ? 'bg-green-500' : 'bg-blue-600'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Checklist */}
      <ul className="space-y-2">
        {docs.map((doc, index) => (
          <li key={index}>
            <button
              onClick={() => toggle(index)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                checked.includes(index)
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {/* Checkbox */}
              <span className={`w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                checked.includes(index)
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-slate-300 bg-white'
              }`}>
                {checked.includes(index) && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              {/* Label */}
              <span className={`text-sm md:text-base flex-1 ${
                checked.includes(index) ? 'text-slate-500 line-through' : 'text-slate-700'
              }`}>
                {doc}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Status message */}
      {allDone ? (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 text-sm font-medium">{tt.allDone}</p>
        </div>
      ) : docs.length > 0 && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-amber-800 text-xs md:text-sm">⚠️ {tt.note}</p>
        </div>
      )}

      {/* Reset button */}
      {checked.length > 0 && (
        <button 
          onClick={() => { setChecked([]); localStorage.removeItem(storageKey); }}
          className="mt-3 text-xs text-slate-400 hover:text-red-600 transition-colors"
        >
          {tt.reset} ✓
        </button>
      )}
    </div>
  );
}
