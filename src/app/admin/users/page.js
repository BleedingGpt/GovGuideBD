'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminUsers() {
  const [users, setUsers] = useState([
    { _id: '1', name: 'Admin', email: 'admin@govguide.bd', role: 'admin', subscription: 'premium', created_at: new Date() },
    { _id: '2', name: 'Test User', email: 'test@test.com', role: 'user', subscription: 'free', created_at: new Date() },
  ]);

  const handleUpgrade = (userId) => {
    setUsers(users.map(u => 
      u._id === userId ? { ...u, subscription: 'premium' } : u
    ));
    alert('User upgraded to premium!');
  };

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-slate-600 hover:text-blue-700">
              ← Back
            </Link>
            <h1 className="text-xl font-bold text-slate-800">Manage Users</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">User</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Role</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Subscription</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-b border-gray-100">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.subscription === 'premium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {user.subscription}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {user.subscription === 'free' && (
                      <button
                        onClick={() => handleUpgrade(user._id)}
                        className="px-3 py-1 text-xs bg-blue-700 text-white rounded-lg hover:bg-blue-800"
                      >
                        Upgrade to Premium
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}