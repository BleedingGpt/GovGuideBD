'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminAnalytics() {
  const stats = [
    { label: 'Total Views', value: '15,234', change: '+12%' },
    { label: 'Unique Visitors', value: '8,456', change: '+8%' },
    { label: 'Avg. Time on Site', value: '2:34', change: '+5%' },
    { label: 'Bounce Rate', value: '45%', change: '-3%' },
  ];

  const topServices = [
    { name: 'NID Registration', views: 2345 },
    { name: 'Passport Application', views: 1890 },
    { name: 'Birth Certificate', views: 1567 },
    { name: 'Trade License', views: 1234 },
    { name: 'Land Mutation', views: 987 },
  ];

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-slate-600 hover:text-blue-700">
              ← Back
            </Link>
            <h1 className="text-xl font-bold text-slate-800">Analytics</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-xs text-green-600">{stat.change} from last month</p>
            </div>
          ))}
        </div>

        {/* Top Services */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Top Services</h2>
          <div className="space-y-3">
            {topServices.map((service, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs">
                    {index + 1}
                  </span>
                  <span className="text-slate-700">{service.name}</span>
                </div>
                <span className="text-slate-600 text-sm">{service.views} views</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}