import React, { useState, useEffect } from 'react';
import { Bookmark, Globe, Lock, Trash2, Search, ExternalLink, Calendar, User } from 'lucide-react';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const AdminTravelLists = () => {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { success, error: toastError } = useToast();

  const fetchTravelLists = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/travel-lists');
      setLists(res.data.data);
    } catch (err) {
      console.error('Failed to load travel lists:', err.message);
      toastError('Failed to load travel lists');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTravelLists();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete public travel list "${name}"?`)) return;
    try {
      await api.delete(`/travel-lists/${id}`);
      setLists((prev) => prev.filter((l) => l._id !== id));
      success(`Travel list "${name}" deleted`);
    } catch (err) {
      toastError(err.message);
    }
  };

  const filteredLists = lists.filter(
    (l) =>
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.user?.name && l.user.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l.description && l.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Travel Lists Oversight</h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Moderate and explore public personal travel collections created by users.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search list name or creator..."
            className="w-full bg-surface-adminCard text-xs text-white pl-9 pr-4 py-2 rounded-xl border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Lists Table */}
      <div className="bg-surface-adminCard rounded-2xl border border-surface-adminBorder overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">Loading travel lists...</div>
        ) : filteredLists.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">No travel lists found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-admin/80 text-gray-400 uppercase font-mono border-b border-surface-adminBorder">
                <tr>
                  <th className="p-4 font-semibold">List</th>
                  <th className="p-4 font-semibold">Creator</th>
                  <th className="p-4 font-semibold">Items</th>
                  <th className="p-4 font-semibold">Visibility</th>
                  <th className="p-4 font-semibold">Created</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-adminBorder text-gray-300">
                {filteredLists.map((list) => (
                  <tr key={list._id} className="hover:bg-surface-admin/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={list.coverPhoto || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=200&q=80'}
                          alt={list.name}
                          className="w-12 h-10 object-cover rounded-lg flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-white text-sm">{list.name}</p>
                          <p className="text-[11px] text-gray-400 max-w-[200px] truncate">{list.description || 'No description'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1.5 text-white font-medium">
                        <User className="w-3.5 h-3.5 text-brand-400" />
                        <span>{list.user?.name || 'Anonymous User'}</span>
                      </div>
                      <span className="text-[10px] text-gray-400">{list.user?.email}</span>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-950 text-brand-300 border border-brand-800">
                        {list.items?.length || 0} items
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        list.isPublic ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {list.isPublic ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                        <span>{list.isPublic ? 'Public' : 'Private'}</span>
                      </span>
                    </td>
                    <td className="p-4 text-gray-400">
                      {formatDate(list.createdAt)}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <a
                        href={`/travel-list/${list._id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-surface-admin transition-colors"
                        title="View Public List"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleDelete(list._id, list.name)}
                        className="inline-flex items-center p-1.5 rounded-lg text-gray-400 hover:text-dangerRed hover:bg-rose-950/40 transition-colors"
                        title="Delete List"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTravelLists;
