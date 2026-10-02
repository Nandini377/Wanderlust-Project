import React, { useState, useEffect } from 'react';
import { Globe, Lock, Trash2, Search, ExternalLink, User } from 'lucide-react';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminTravelLists = () => {
  const { isDark } = useAdminTheme();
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
    <div className="space-y-6 pb-12 transition-colors duration-200">
      {/* Header with Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
            Travel Lists Oversight
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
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
            className={`w-full text-xs pl-9 pr-4 py-2 rounded-xl border focus:border-[#075E54] focus:outline-none transition-colors ${
              isDark
                ? 'bg-[#0D1B20] text-white border-[#1A2C34]'
                : 'bg-white text-slate-900 border-slate-300'
            }`}
          />
        </div>
      </div>

      {/* Lists Table */}
      <div
        className={`rounded-2xl border overflow-hidden transition-colors ${
          isDark
            ? 'bg-[#0D1B20] border-[#1A2C34]'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">Loading travel lists...</div>
        ) : filteredLists.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">No travel lists found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead
                className={`uppercase font-mono border-b ${
                  isDark
                    ? 'bg-[#071014] text-gray-400 border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-[#043F39] border-slate-200'
                }`}
              >
                <tr>
                  <th className="p-4 font-semibold">List</th>
                  <th className="p-4 font-semibold">Creator</th>
                  <th className="p-4 font-semibold">Items</th>
                  <th className="p-4 font-semibold">Visibility</th>
                  <th className="p-4 font-semibold">Created</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  isDark
                    ? 'divide-[#1A2C34] text-gray-300'
                    : 'divide-slate-100 text-slate-700'
                }`}
              >
                {filteredLists.map((list) => (
                  <tr
                    key={list._id}
                    className={`transition-colors ${
                      isDark ? 'hover:bg-[#071014]/60' : 'hover:bg-[#E8F5F1]/40'
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={list.coverPhoto || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=200&q=80'}
                          alt={list.name}
                          className="w-12 h-10 object-cover rounded-lg flex-shrink-0"
                        />
                        <div>
                          <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {list.name}
                          </p>
                          <p className={`text-[11px] max-w-[200px] truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            {list.description || 'No description'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={`flex items-center space-x-1.5 font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        <User className="w-3.5 h-3.5 text-[#075E54]" />
                        <span>{list.user?.name || 'Anonymous User'}</span>
                      </div>
                      <span className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {list.user?.email}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isDark
                            ? 'bg-[#075E54]/20 text-[#A3D9C9] border border-[#075E54]/40'
                            : 'bg-[#E8F5F1] text-[#075E54] border border-[#075E54]/30'
                        }`}
                      >
                        {list.items?.length || 0} items
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          list.isPublic
                            ? isDark
                              ? 'bg-[#075E54]/20 text-[#A3D9C9] border border-[#075E54]/40'
                              : 'bg-[#E8F5F1] text-[#075E54] border border-[#075E54]/30'
                            : isDark
                            ? 'bg-amber-950/60 text-amber-400 border border-amber-800'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {list.isPublic ? <Globe className="w-3 h-3 text-[#075E54]" /> : <Lock className="w-3 h-3" />}
                        <span>{list.isPublic ? 'Public' : 'Private'}</span>
                      </span>
                    </td>
                    <td className={`p-4 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      {formatDate(list.createdAt)}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <a
                        href={`/travel-list/${list._id}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center p-1.5 rounded-lg transition-colors ${
                          isDark
                            ? 'text-gray-400 hover:text-white hover:bg-[#071014]'
                            : 'text-slate-500 hover:text-[#075E54] hover:bg-[#E8F5F1]'
                        }`}
                        title="View Public List"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleDelete(list._id, list.name)}
                        className="inline-flex items-center p-1.5 rounded-lg text-gray-400 hover:text-dangerRed hover:bg-rose-500/10 transition-colors cursor-pointer"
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
