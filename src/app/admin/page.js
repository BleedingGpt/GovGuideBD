'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';

const stats = [
  { label: 'Total Services', value: '500+', icon: '📋', color: 'bg-blue-100' },
  { label: 'Total Users', value: '12,450', icon: '👥', color: 'bg-green-100' },
  { label: 'Premium Users', value: '2,340', icon: '⭐', color: 'bg-amber-100' },
  { label: 'Monthly Revenue', value: '৳45K', icon: '💰', color: 'bg-emerald-100' }
];

const recentActivity = [
  { user: 'Rahim U.', action: 'Registered', service: 'NID Application', time: '2 min ago' },
  { user: 'Karim M.', action: 'Upgraded to Premium', service: '-', time: '15 min ago' },
  { user: 'Jamal H.', action: 'Viewed', service: 'Passport Renewal', time: '1 hour ago' },
  { user: 'Ahmed K.', action: 'Registered', service: 'Trade License', time: '2 hours ago' }
];

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    
    const userData = JSON.parse(storedUser);
    if (userData.role !== 'admin') {
      router.push('/services');
      return;
    }
    
    setUser(userData);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
            </Link>
            <h1 className="text-xl font-bold text-slate-800">Admin Dashboard</h1>
          </div>
          
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm text-slate-600 hover:text-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Welcome back, {user.name}!</h2>
          <p className="text-slate-600">Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-xl`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-slate-800 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/admin/services"
                className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <span className="text-2xl">📋</span>
                <p className="font-medium text-slate-800 mt-2">Manage Services</p>
              </Link>
              <Link
                href="/admin/users"
                className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <span className="text-2xl">👥</span>
                <p className="font-medium text-slate-800 mt-2">Manage Users</p>
              </Link>
              <Link
                href="/admin/analytics"
                className="p-4 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
              >
                <span className="text-2xl">📊</span>
                <p className="font-medium text-slate-800 mt-2">Analytics</p>
              </Link>
              <Link
                href="/admin/settings"
                className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
              >
                <span className="text-2xl">⚙️</span>
                <p className="font-medium text-slate-800 mt-2">Settings</p>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-slate-800 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">{activity.user}</p>
                    <p className="text-xs text-slate-500">
                      {activity.action} {activity.service !== '-' && `• ${activity.service}`}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}