'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    
    const userData = JSON.parse(storedUser);
    setUser(userData);

    // Fetch services
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data.slice(0, 4)); // Show top 4
        setLoading(false);
      });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Welcome, {user.name}!</h1>
              <p className="text-slate-600">{user.email}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="text-sm text-slate-600 hover:text-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Premium Status Banner */}
        {user.subscription === 'premium' ? (
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl p-6 mb-6 text-white">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⭐</span>
              <div>
                <h2 className="text-xl font-bold">Premium Member</h2>
                <p className="text-amber-100">You have access to premium features!</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl p-6 mb-6 border border-amber-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌟</span>
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">Upgrade to Premium</h2>
                  <p className="text-slate-600 text-sm">Get exclusive templates & guides</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600">
                Upgrade - 199/month
              </button>
            </div>
          </div>
        )}

        {/* Quick Access */}
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Popular Services</h2>
        
        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service) => (
              <Link
                key={service._id}
                href={`/service/${service._id}`}
                className="bg-white p-4 rounded-xl border border-gray-100 hover:shadow-md hover:border-blue-700 transition-all"
              >
                <h3 className="font-medium text-slate-800">{service.title_en}</h3>
                <p className="text-sm text-slate-500 mt-1">{service.fees === 0 ? 'Free' : `৳${service.fees}`}</p>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/services" className="text-blue-700 hover:underline">
            View all services →
          </Link>
        </div>
      </div>
    </div>
  );
}