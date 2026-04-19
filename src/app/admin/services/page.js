'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-slate-600 hover:text-blue-700">
              ← Back
            </Link>
            <h1 className="text-xl font-bold text-slate-800">Manage Services</h1>
          </div>
          <button className="px-4 py-2 bg-blue-700 text-white text-sm rounded-lg">
            + Add Service
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-12 h-12 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading...</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Service</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Fee</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Views</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service._id} className="border-b border-gray-100">
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-800">{service.title_en}</p>
                      <p className="text-sm text-slate-500">{service.title_bn}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                        {service.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {service.fees === 0 ? 'Free' : `৳${service.fees}`}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {service.views || 0}
                    </td>
                    <td className="px-4 py-3">
                      <button className="px-2 py-1 text-xs text-blue-700 hover:underline">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-center text-slate-500 mt-4">
          Total: {services.length} services in database
        </p>
      </div>
    </div>
  );
}