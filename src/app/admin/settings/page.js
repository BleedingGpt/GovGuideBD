'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'GovGuide BD',
    siteDescription: 'Bangladesh Government Services Guide',
    supportEmail: 'support@govguide.bd',
    supportPhone: '166001',
  });

  const handleSave = () => {
    alert('Settings saved!');
  };

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-slate-600 hover:text-blue-700">
              ← Back
            </Link>
            <h1 className="text-xl font-bold text-slate-800">Settings</h1>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Site Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({...settings, siteName: e.target.value})}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Site Description</label>
            <textarea
              value={settings.siteDescription}
              onChange={(e) => setSettings({...settings, siteDescription: e.target.value})}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-700"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings({...settings, supportEmail: e.target.value})}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Support Phone</label>
            <input
              type="text"
              value={settings.supportPhone}
              onChange={(e) => setSettings({...settings, supportPhone: e.target.value})}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full px-4 py-2 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}