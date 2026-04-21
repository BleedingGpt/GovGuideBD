'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const categories = ['nid', 'passport', 'land', 'business', 'education', 'health'];

export default function AdminServices() {
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title_en: '', title_bn: '', category: 'nid', description_en: '', description_bn: '',
    documents: [], documents_bn: [], fees: 0, processing_time: '', office_info: { locations: [], contacts: [] },
    intent_keywords: [], related_services: [], is_premium: false
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user || JSON.parse(user).role !== 'admin') {
      router.push('/login');
    }
    fetchServices();
  }, []);

  const fetchServices = () => {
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
  };

  const openAdd = () => {
    setEditingService(null);
    setFormData({
      title_en: '', title_bn: '', category: 'nid', description_en: '', description_bn: '',
      documents: [], documents_bn: [], fees: 0, processing_time: '',
      office_info: { locations: [], contacts: [] },
      intent_keywords: [], related_services: [], is_premium: false
    });
    setShowModal(true);
  };

  const openEdit = (service) => {
    setEditingService(service);
    setFormData({
      title_en: service.title_en || '',
      title_bn: service.title_bn || '',
      category: service.category || 'nid',
      description_en: service.description_en || '',
      description_bn: service.description_bn || '',
      documents: service.documents || [],
      documents_bn: service.documents_bn || [],
      fees: service.fees || 0,
      processing_time: service.processing_time || '',
      office_info: service.office_info || { locations: [], contacts: [] },
      intent_keywords: service.intent_keywords || [],
      related_services: service.related_services || [],
      is_premium: service.is_premium || false
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = editingService 
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/services/${editingService._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/services`;
      
      const method = editingService ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setShowModal(false);
        fetchServices();
      } else {
        alert('Error saving service');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services/${id}`, {
        method: 'DELETE'
      });
      fetchServices();
    } catch (err) {
      alert('Error deleting: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen pt-14 md:pt-16 bg-slate-50">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-slate-600 hover:text-blue-700">← Back</Link>
            <h1 className="text-xl font-bold text-slate-800">Manage Services</h1>
          </div>
          <button onClick={openAdd} className="px-4 py-2 bg-blue-700 text-white text-sm rounded-lg hover:bg-blue-800">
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
                    <td className="px-4 py-3 text-slate-600">{service.views || 0}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(service)} className="px-2 py-1 text-xs text-blue-700 hover:underline">Edit</button>
                        <button onClick={() => handleDelete(service._id)} className="px-2 py-1 text-xs text-red-700 hover:underline">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-center text-slate-500 mt-4">Total: {services.length} services</p>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold">{editingService ? 'Edit Service' : 'Add New Service'}</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Title (English)</label>
                  <input type="text" value={formData.title_en} onChange={e => setFormData({...formData, title_en: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Title (Bangla)</label>
                  <input type="text" value={formData.title_bn} onChange={e => setFormData({...formData, title_bn: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg">
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description (English)</label>
                <textarea value={formData.description_en} onChange={e => setFormData({...formData, description_en: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" rows={3} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description (Bangla)</label>
                <textarea value={formData.description_bn} onChange={e => setFormData({...formData, description_bn: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Fee (৳)</label>
                  <input type="number" value={formData.fees} onChange={e => setFormData({...formData, fees: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Processing Time</label>
                  <input type="text" value={formData.processing_time} onChange={e => setFormData({...formData, processing_time: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg" placeholder="e.g., 15-30 days" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Documents (comma separated)</label>
                <input type="text" value={formData.documents.join(', ')} onChange={e => setFormData({...formData, documents: e.target.value.split(',').map(s => s.trim())})}
                  className="w-full px-3 py-2 border rounded-lg" placeholder="NID, Photo, Birth certificate" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={formData.is_premium} onChange={e => setFormData({...formData, is_premium: e.target.checked})}
                  className="w-4 h-4" />
                <label className="text-sm text-slate-700">Premium Service</label>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" disabled={saving}
                  className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 disabled:opacity-50">
                  {saving ? 'Saving...' : (editingService ? 'Update' : 'Create')}
                </button>
                <button type="button" onClick={() => setShowModal(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}