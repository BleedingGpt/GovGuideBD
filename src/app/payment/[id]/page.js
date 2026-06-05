'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [senderNumber, setSenderNumber] = useState('');
  const [txnId, setTxnId] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [step, setStep] = useState('form'); // form → processing → done

  const MERCHANT_NUMBER = '01888888888';

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        const found = Array.isArray(data)
          ? data.find(s => s._id === params.id)
          : null;
        setService(found || data[0]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!senderNumber.trim() || !txnId.trim()) return;

    setStep('processing');
    setTimeout(() => {
      // Save to localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('premium_purchases') || '{}');
        existing[params.id] = {
          purchasedAt: new Date().toISOString(),
          txnId: txnId.trim(),
          senderNumber: senderNumber.trim()
        };
        localStorage.setItem('premium_purchases', JSON.stringify(existing));
      } catch (e) { /* ignore */ }
      
      setConfirmed(true);
      setStep('done');
    }, 2000);
  };

  const t = {
    en: {
      title: 'Upgrade to Premium',
      subtitle: 'Get priority support and guided assistance for',
      merchantLabel: 'Send money to this bKash Merchant number:',
      senderPlaceholder: 'Your bKash account number (01XXXXXXXXX)',
      txnPlaceholder: 'Enter bKash Transaction ID (trxABCD123)',
      payNow: `Pay ৳${service?.fees || 199}`,
      processing: 'Verifying payment...',
      success: '✅ Payment Successful!',
      successMsg: 'You now have premium access for',
      redirect: 'Go back to service',
      back: '← Back',
      note: 'This is a demo. Enter any transaction ID to test.',
      footer: 'Your information is secure. This is a demo simulation.'
    },
    bn: {
      title: 'প্রিমিয়ামে আপগ্রেড করুন',
      subtitle: 'জন্য প্রিরিটি সাপোর্ট এবং গাইডেড সহায়তা পান',
      merchantLabel: 'এই bKash মার্চেন্ট নম্বরে টাকা পাঠান:',
      senderPlaceholder: 'আপনার bKash অ্যাকাউন্ট নম্বর (০১XXXXXXXXX)',
      txnPlaceholder: 'bKash ট্রানজেকশন আইডি দিন (trxABCD123)',
      payNow: `${service?.fees || 199} টাকা পরিশোধ করুন`,
      processing: 'পেমেন্ট যাচাই করা হচ্ছে...',
      success: '✅ পেমেন্ট সফল হয়েছে!',
      successMsg: 'আপনার জন্য প্রিমিয়াম অ্যাক্সেস সক্রিয় হয়েছে',
      redirect: 'সেবায় ফিরে যান',
      back: '← পেছনে',
      note: 'এটি একটি ডেমো। যেকোনো ট্রানজেকশন আইডি দিয়ে টেস্ট করুন।',
      footer: 'আপনার তথ্য নিরাপদ। এটি একটি ডেমো সিমুলেশন।'
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const lang = typeof window !== 'undefined' ? (localStorage.getItem('lang') || 'en') : 'en';
  const tt = t[lang] || t.en;
  const fee = service?.fees || 199;

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        <Link href={`/service/${params.id}`} className="text-sm text-slate-500 hover:text-blue-700 mb-6 inline-block">
          {tt.back}
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white p-6 text-center">
            <div className="text-4xl mb-2">💎</div>
            <h1 className="text-xl font-bold">{tt.title}</h1>
            <p className="text-blue-200 text-sm mt-1">{tt.subtitle} {service?.title_en}</p>
          </div>

          {step === 'done' && confirmed ? (
            /* Success State */
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{tt.success}</h2>
              <p className="text-slate-600 text-sm mb-2">
                {tt.successMsg} <strong>{service?.title_en}</strong>
              </p>
              <p className="text-xs text-slate-400 mb-6">Txn ID: {txnId}</p>
              <Link
                href={`/service/${params.id}`}
                className="inline-block px-6 py-3 bg-blue-700 text-white font-medium rounded-xl hover:bg-blue-800 transition-colors"
              >
                {tt.redirect} →
              </Link>
            </div>
          ) : step === 'processing' ? (
            /* Processing */
            <div className="p-12 text-center">
              <div className="w-16 h-16 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600">{tt.processing}</p>
            </div>
          ) : (
            /* Payment Form */
            <div className="p-6 space-y-6">
              {/* Service & Price */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-slate-800">{service?.title_en}</p>
                  <p className="text-xs text-slate-500">Premium Access — Priority Support</p>
                </div>
                <span className="text-xl font-bold text-blue-700">৳{fee}</span>
              </div>

              {/* bKash Merchant Info */}
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    bK
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{tt.merchantLabel}</p>
                    <p className="text-lg font-bold text-slate-900">{MERCHANT_NUMBER}</p>
                    <p className="text-xs text-rose-600 mt-1">{tt.note}</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {lang === 'bn' ? 'আপনার bKash নম্বর' : 'Your bKash Number'}
                  </label>
                  <input
                    type="text"
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value)}
                    placeholder={tt.senderPlaceholder}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {lang === 'bn' ? 'ট্রানজেকশন আইডি' : 'Transaction ID'}
                  </label>
                  <input
                    type="text"
                    value={txnId}
                    onChange={(e) => setTxnId(e.target.value)}
                    placeholder={tt.txnPlaceholder}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-700 transition-colors"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  {tt.payNow}
                </button>
              </form>

              <p className="text-xs text-slate-400 text-center">{tt.footer}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
