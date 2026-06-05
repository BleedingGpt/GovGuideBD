'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const AUTO_REPLIES_EN = [
  "Thanks for reaching out! Let me check your service details. 👍",
  "Great question! For this service, make sure you have all your original documents ready before visiting the office.",
  "You can track your application status at the respective government portal. I can help you find the right link!",
  "The processing time can vary. Have you completed all the document checklist items?",
  "No worries! Here's a tip: always keep photocopies of everything you submit. Trust me on this one.",
  "If you're unsure about any step, just ask! That's what I'm here for. 🎯",
  "Quick reminder: government offices are usually open Sunday-Thursday, 9am-5pm. Plan your visit accordingly!",
  "You're doing great! Let me know if there's anything else you need help with.",
  "The fee mentioned on the service page is the standard rate. Additional charges may apply for express service.",
  "Happy to help! Is there a specific step in the procedure you're stuck on?"
];

const AUTO_REPLIES_BN = [
  "যোগাযোগ করার জন্য ধন্যবাদ! আমি আপনার সেবার তথ্য দেখছি। 👍",
  "চমৎকার প্রশ্ন! এই সেবার জন্য অফিসে যাওয়ার আগে সব মূল ডকুমেন্ট প্রস্তুত রাখুন।",
  "আপনার আবেদনের অবস্থা সম্পর্কিত সরকারি পোর্টালে ট্র্যাক করতে পারেন। আমি সঠিক লিংক খুঁজে দিতে পারি!",
  "প্রসেসিং টাইম বিভিন্ন হতে পারে। আপনি কি সব ডকুমেন্ট চেকলিস্ট সম্পন্ন করেছেন?",
  "চিন্তা নেই! একটি টিপস: জমা দেওয়া প্রতিটি কাগজের ফটোকপি নিজের কাছে রাখবেন।",
  "যেকোনো ধাপে unsure হলে জিজ্ঞাসা করুন! আমি এখানে আছি। 🎯",
  "মনে রাখবেন: সরকারি অফিস সাধারণত রবি-বৃহস্পতি, সকাল ৯টা-বিকেল ৫টা খোলা থাকে।",
  "আপনি খুব ভালো করছেন! আর কোনো সাহায্যের প্রয়োজন হলে জানাবেন।",
  "সেবা পৃষ্ঠায় উল্লেখিত ফি হলো স্ট্যান্ডার্ড রেট। এক্সপ্রেস সার্ভিসের জন্য অতিরিক্ত চার্জ হতে পারে।",
  "সাহায্য করতে পেরে খুশি! প্রক্রিয়ার কোনো নির্দিষ্ট ধাপে আটকে আছেন?"
];

export default function PriorityChat({ service, lang }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const storageKey = `premium-chat-${service._id}`;

  useEffect(() => {
    // Check if user has premium for this service
    try {
      const purchases = JSON.parse(localStorage.getItem('premium_purchases') || '{}');
      setIsPremium(!!purchases[service._id]);
    } catch (e) { /* ignore */ }

    // Load chat history
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setMessages(JSON.parse(saved));
    } catch (e) { /* ignore */ }
  }, [service._id, storageKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const saveMessages = (msgs) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(msgs));
    } catch (e) { /* ignore */ }
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = { role: 'user', text: text.trim(), time: new Date().toISOString() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    saveMessages(updated);
    setInput('');

    // Auto-reply after delay
    const replies = lang === 'bn' ? AUTO_REPLIES_BN : AUTO_REPLIES_EN;
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    setTimeout(() => {
      const agentMsg = { 
        role: 'agent', 
        text: randomReply, 
        time: new Date().toISOString() 
      };
      const withReply = [...updated, agentMsg];
      setMessages(withReply);
      saveMessages(withReply);
    }, 1000 + Math.random() * 1500);
  };

  const t = {
    en: {
      title: 'Priority Support',
      subtitle: 'Get 1-on-1 help from our support team',
      placeholder: 'Type your question...',
      send: 'Send',
      premium: '💎 Premium',
      upgrade: 'Get Priority Support',
      upgradeDesc: 'Chat with a real person for step-by-step help with your application.',
      buy: 'Buy for ৳' + (service?.fees || 199),
      empty: 'No messages yet. Ask anything about this service!',
      agent: 'Support Agent',
      you: 'You'
    },
    bn: {
      title: 'প্রিরিটি সাপোর্ট',
      subtitle: 'আমাদের সাপোর্ট টিমের কাছ থেকে ১-অন-১ সাহায্য নিন',
      placeholder: 'আপনার প্রশ্ন লিখুন...',
      send: 'পাঠান',
      premium: '💎 প্রিমিয়াম',
      upgrade: 'প্রিরিটি সাপোর্ট পান',
      upgradeDesc: 'আপনার আবেদনের জন্য ধাপে ধাপে সাহায্য পেতে একজন real person-এর সাথে চ্যাট করুন।',
      buy: 'কিনুন ৳' + (service?.fees || 199),
      empty: 'কোনো মেসেজ নেই। এই সেবা সম্পর্কে কিছু জিজ্ঞাসা করুন!',
      agent: 'সাপোর্ট এজেন্ট',
      you: 'আপনি'
    }
  };

  const tt = t[lang] || t.en;

  if (!isPremium) {
    return (
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">💎</span>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm md:text-base">{tt.upgrade}</h3>
            <p className="text-xs text-slate-500">{tt.upgradeDesc}</p>
          </div>
        </div>
        <Link
          href={`/payment/${service._id}`}
          className="block w-full mt-3 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-medium text-sm rounded-xl text-center transition-colors"
        >
          {tt.buy}
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Chat Header */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center text-white text-sm">
            💎
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-slate-800 text-sm">{tt.title}</h3>
            <p className="text-xs text-green-600 font-medium">● {lang === 'bn' ? 'অনলাইন' : 'Online'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-semibold rounded-full">
            {tt.premium}
          </span>
          <span className="text-slate-400 text-lg">{chatOpen ? '−' : '+'}</span>
        </div>
      </button>

      {/* Chat Body */}
      {chatOpen && (
        <div className="border-t border-gray-100">
          <div className="h-48 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-xs text-slate-400 text-center">{tt.empty}</p>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3 py-2 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white rounded-br-sm'
                      : 'bg-white border border-gray-200 rounded-bl-sm'
                  }`}>
                    {msg.role === 'agent' && (
                      <p className="text-[10px] text-blue-600 font-medium mb-0.5">{tt.agent}</p>
                    )}
                    <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    <p className={`text-[9px] mt-1 ${
                      msg.role === 'user' ? 'text-blue-200' : 'text-slate-400'
                    }`}>
                      {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-100 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder={tt.placeholder}
                className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition-colors"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="px-3 py-2 bg-blue-700 text-white text-xs rounded-lg disabled:opacity-50 hover:bg-blue-800 transition-colors"
              >
                {tt.send}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
