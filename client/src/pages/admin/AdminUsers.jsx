import React, { useState, useEffect } from 'react';
import { Search, Shield, User as UserIcon, ShieldAlert } from 'lucide-react';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admin/users?q=${encodeURIComponent(searchTerm)}`);
      setUsers(res.data.data);
    } catch (err) {
      console.error('Failed to load users:', err.message);
      toastError('Failed to load user list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleToggle = async (userId, currentRole, userName) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    if (!window.confirm(`Change ${userName}'s role from ${currentRole} to ${newRole}?`)) return;

    try {
      await api.put(`/admin/users/${userId}/role`, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      );
      success(`${userName} is now an ${newRole}`);
    } catch (err) {
      toastError(err.message);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white">Registered Users</h2>
        <p className="text-xs sm:text-sm text-gray-400">
          Manage customer accounts, view booking history counts, and assign administrator privileges.
        </p>
      </div>

      {/* Search Toolbar */}
      <div className="bg-surface-adminCard p-4 rounded-card border border-surface-adminBorder flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full bg-surface-admin text-xs sm:text-sm text-white pl-10 pr-4 py-2 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
          />
        </div>

        <span className="text-xs font-bold text-gray-400 hidden sm:inline">
          {filteredUsers.length} Users Total
        </span>
      </div>

      {/* Users Table */}
      <div className="bg-surface-adminCard rounded-card border border-surface-adminBorder overflow-hidden shadow-elevated">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-admin text-gray-400 uppercase font-mono border-b border-surface-adminBorder">
              <tr>
                <th className="p-4 font-semibold">User</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Phone</th>
                <th className="p-4 font-semibold">Role</th>
                <th className="p-4 font-semibold">Trips Booked</th>
                <th className="p-4 font-semibold">Registered</th>
                <th className="p-4 font-semibold text-right">Role Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-adminBorder text-gray-300">
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No users matching criteria.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-surface-admin/40 transition-colors">
                    {/* User */}
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-full bg-surface-adminCard text-brand-gold flex items-center justify-center font-bold text-xs border border-surface-adminBorder flex-shrink-0">
                          {(u.name || 'U').trim().charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-white">{u.name}</span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="p-4 text-gray-300 font-mono">{u.email}</td>

                    {/* Phone */}
                    <td className="p-4 text-gray-400">{u.phone || '—'}</td>

                    {/* Role */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          u.role === 'admin'
                            ? 'bg-brand-950 text-brand-300 border border-brand-800'
                            : 'bg-gray-800 text-gray-400'
                        }`}
                      >
                        {u.role === 'admin' ? (
                          <Shield className="w-3 h-3 mr-1 text-brand-400" />
                        ) : (
                          <UserIcon className="w-3 h-3 mr-1" />
                        )}
                        {u.role}
                      </span>
                    </td>

                    {/* Bookings count */}
                    <td className="p-4 font-bold text-white">{u.bookingsCount || 0}</td>

                    {/* Joined date */}
                    <td className="p-4 text-gray-400">{formatDate(u.createdAt)}</td>

                    {/* Action */}
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleRoleToggle(u._id, u.role, u.name)}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
                          u.role === 'admin'
                            ? 'bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800'
                            : 'bg-brand-950 hover:bg-brand-900 text-brand-300 border border-brand-800'
                        }`}
                      >
                        {u.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
