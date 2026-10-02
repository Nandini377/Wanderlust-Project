import React, { useState, useEffect } from 'react';
import {
  Search,
  Shield,
  User as UserIcon,
  Trash2,
  Plus,
  X,
  UserPlus,
  ArrowUpRight,
  ArrowDownRight,
  Lock,
  Mail,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminUsers = () => {
  const { isDark } = useAdminTheme();
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all'); // 'all' | 'admin' | 'user'
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addMode, setAddMode] = useState('new'); // 'new' | 'promote'
  const [selectedUserIdToPromote, setSelectedUserIdToPromote] = useState('');

  // New admin form state
  const [newAdminForm, setNewAdminForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'admin',
  });
  const [creating, setCreating] = useState(false);

  const { success, error: toastError } = useToast();
  const { user: currentUser } = useAuth();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/users');
      setUsers(res.data.data || []);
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
    // Prevent accidental self-demotion
    if (currentUser?._id === userId && currentRole === 'admin') {
      const confirmSelf = window.confirm(
        '⚠️ WARNING: You are about to remove your own administrator privileges. If you proceed, you will immediately lose access to this admin dashboard. Are you absolutely sure?'
      );
      if (!confirmSelf) return;
    } else {
      const newRole = currentRole === 'admin' ? 'user' : 'admin';
      const confirmAction = window.confirm(
        `Are you sure you want to change ${userName}'s role from "${currentRole}" to "${newRole}"?`
      );
      if (!confirmAction) return;
    }

    const targetRole = currentRole === 'admin' ? 'user' : 'admin';

    try {
      await api.put(`/admin/users/${userId}/role`, { role: targetRole });
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: targetRole } : u))
      );
      success(`Updated ${userName}'s role to ${targetRole}`);
    } catch (err) {
      toastError(err.message);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (currentUser?._id === userId) {
      toastError('You cannot delete your own active administrator account.');
      return;
    }

    if (
      !window.confirm(
        `Are you sure you want to permanently delete user account "${userName}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await api.delete(`/admin/users/${userId}`);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      success(`User account "${userName}" deleted successfully.`);
    } catch (err) {
      toastError(err.message);
    }
  };

  const handleCreateNewAdmin = async (e) => {
    e.preventDefault();
    if (!newAdminForm.name || !newAdminForm.email || !newAdminForm.password) {
      toastError('Please fill in name, email, and password.');
      return;
    }

    try {
      setCreating(true);
      const res = await api.post('/admin/users', newAdminForm);
      success(res.data.message || 'New Administrator account created successfully!');
      setNewAdminForm({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'admin',
      });
      setAddModalOpen(false);
      fetchUsers();
    } catch (err) {
      toastError(err.response?.data?.message || err.message || 'Failed to create admin user');
    } finally {
      setCreating(false);
    }
  };

  const handlePromoteExistingUser = async (e) => {
    e.preventDefault();
    if (!selectedUserIdToPromote) {
      toastError('Please select a user to promote.');
      return;
    }

    const targetUser = users.find((u) => u._id === selectedUserIdToPromote);
    try {
      setCreating(true);
      await api.put(`/admin/users/${selectedUserIdToPromote}/role`, { role: 'admin' });
      success(`User "${targetUser?.name || 'User'}" promoted to Administrator successfully!`);
      setSelectedUserIdToPromote('');
      setAddModalOpen(false);
      fetchUsers();
    } catch (err) {
      toastError(err.response?.data?.message || err.message || 'Failed to promote user');
    } finally {
      setCreating(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.phone?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole =
      roleFilter === 'all' ? true : u.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const totalAdminsCount = users.filter((u) => u.role === 'admin').length;
  const regularUsersList = users.filter((u) => u.role !== 'admin');

  return (
    <div className="space-y-6 pb-12 transition-colors duration-200">
      {/* Top Header with Add Admin Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
            User & Access Management
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
            Manage registered customer accounts, view booking activity counts, and assign administrator privileges.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setAddMode('new');
              setAddModalOpen(true);
            }}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Admin</span>
          </button>
        </div>
      </div>

      {/* Role Filter Tabs & Search Toolbar */}
      <div
        className={`p-4 rounded-card border flex flex-col md:flex-row items-center justify-between gap-4 transition-colors ${
          isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email or phone..."
            className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
              isDark
                ? 'bg-[#071014] text-white border-[#1A2C34]'
                : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
            }`}
          />
        </div>

        {/* Role Filter Tabs */}
        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setRoleFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              roleFilter === 'all'
                ? 'bg-[#075E54] text-white shadow-sm'
                : isDark
                ? 'bg-[#071014] text-gray-400 hover:text-white'
                : 'bg-slate-100 text-slate-600 hover:text-[#075E54]'
            }`}
          >
            All Accounts ({users.length})
          </button>

          <button
            onClick={() => setRoleFilter('admin')}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              roleFilter === 'admin'
                ? 'bg-[#075E54] text-white shadow-sm'
                : isDark
                ? 'bg-[#071014] text-[#F5B301] hover:text-white'
                : 'bg-[#FFF8E7] text-[#B48200] hover:text-[#075E54]'
            }`}
          >
            <Shield className="w-3.5 h-3.5 mr-1 text-[#F5B301]" />
            <span>Administrators ({totalAdminsCount})</span>
          </button>

          <button
            onClick={() => setRoleFilter('user')}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              roleFilter === 'user'
                ? 'bg-[#075E54] text-white shadow-sm'
                : isDark
                ? 'bg-[#071014] text-gray-400 hover:text-white'
                : 'bg-slate-100 text-slate-600 hover:text-[#075E54]'
            }`}
          >
            <UserIcon className="w-3.5 h-3.5 mr-1" />
            <span>Travelers ({users.length - totalAdminsCount})</span>
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div
        className={`rounded-card border overflow-hidden shadow-elevated transition-colors ${
          isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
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
                <th className="p-4 font-semibold">User Profile</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Role / Permissions</th>
                <th className="p-4 font-semibold text-center">Trips Booked</th>
                <th className="p-4 font-semibold">Registered Date</th>
                <th className="p-4 font-semibold text-right">Admin Role Action</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isDark ? 'divide-[#1A2C34] text-gray-300' : 'divide-slate-100 text-slate-700'
              }`}
            >
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400">
                    Loading accounts from database...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400">
                    No accounts matching selected criteria.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isUserAdmin = u.role === 'admin';
                  const isCurrentSessionUser = currentUser?._id === u._id;

                  return (
                    <tr
                      key={u._id}
                      className={`transition-colors ${
                        isDark ? 'hover:bg-[#071014]/60' : 'hover:bg-[#E8F5F1]/40'
                      }`}
                    >
                      {/* User Profile */}
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border flex-shrink-0 ${
                              isUserAdmin
                                ? isDark
                                  ? 'bg-[#043F39] text-[#F5B301] border-[#0D806F]'
                                  : 'bg-[#FFF8E7] text-[#B48200] border-[#F5B301]/40'
                                : isDark
                                ? 'bg-[#071014] text-[#A3D9C9] border-[#1A2C34]'
                                : 'bg-[#E8F5F1] text-[#075E54] border-[#075E54]/20'
                            }`}
                          >
                            {(u.name || 'U').trim().charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className={`font-bold flex items-center space-x-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              <span>{u.name}</span>
                              {isCurrentSessionUser && (
                                <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#075E54]/20 text-[#075E54] dark:text-[#A3D9C9] font-bold rounded">
                                  You
                                </span>
                              )}
                            </p>
                            <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                              {u.phone || 'No phone provided'}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className={`p-4 font-mono font-medium ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                        {u.email}
                      </td>

                      {/* Role Badge */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            isUserAdmin
                              ? isDark
                                ? 'bg-[#F5B301]/10 text-[#F5B301] border border-[#F5B301]/30'
                                : 'bg-[#FFF8E7] text-[#B48200] border border-[#F5B301]/40'
                              : isDark
                              ? 'bg-[#1A2C34] text-gray-300 border border-[#273B45]'
                              : 'bg-[#E8F5F1] text-[#075E54] border border-[#075E54]/20'
                          }`}
                        >
                          {isUserAdmin ? (
                            <>
                              <Shield className="w-3.5 h-3.5 mr-1.5 text-[#F5B301]" />
                              <span>Administrator</span>
                            </>
                          ) : (
                            <>
                              <UserIcon className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                              <span>User</span>
                            </>
                          )}
                        </span>
                      </td>

                      {/* Bookings Count */}
                      <td className={`p-4 text-center font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {u.bookingsCount || 0}
                      </td>

                      {/* Joined Date */}
                      <td className={`p-4 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {formatDate(u.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center space-x-2">
                          {isUserAdmin ? (
                            <button
                              onClick={() => handleRoleToggle(u._id, u.role, u.name)}
                              className={`inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                                isDark
                                  ? 'bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border-rose-800'
                                  : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-300'
                              }`}
                              title="Demote administrator to regular user"
                            >
                              <ArrowDownRight className="w-3.5 h-3.5" />
                              <span>Demote to User</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleRoleToggle(u._id, u.role, u.name)}
                              className={`inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                                isDark
                                  ? 'bg-[#075E54]/20 hover:bg-[#075E54]/40 text-[#A3D9C9] border-[#075E54]/40'
                                  : 'bg-[#E8F5F1] hover:bg-[#D1ECE4] text-[#075E54] border-[#075E54]/30'
                              }`}
                              title="Promote user to administrator"
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" />
                              <span>Promote to Admin</span>
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteUser(u._id, u.name)}
                            disabled={isCurrentSessionUser}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isCurrentSessionUser
                                ? 'opacity-30 cursor-not-allowed text-gray-500'
                                : 'text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer'
                            }`}
                            title={
                              isCurrentSessionUser
                                ? 'Cannot delete your own active account'
                                : 'Delete User Account'
                            }
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Admin Modal (Option A: Create New Admin, Option B: Promote Existing) */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div
            className={`rounded-card max-w-lg w-full p-6 sm:p-8 border space-y-6 shadow-2xl transition-colors ${
              isDark
                ? 'bg-[#0D1B20] border-[#1A2C34] text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Modal Header */}
            <div
              className={`flex items-center justify-between border-b pb-4 ${
                isDark ? 'border-[#1A2C34]' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#075E54] text-white flex items-center justify-center shadow-sm">
                  <Shield className="w-5 h-5 text-[#F5B301]" />
                </div>
                <div>
                  <h3 className={`text-lg font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
                    Add Administrator Account
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Grant full administrative access to a new or existing user.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setAddModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${
                  isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Switch Mode Tabs: Option A (Create New) vs Option B (Promote Existing) */}
            <div
              className={`grid grid-cols-2 p-1 rounded-xl border ${
                isDark ? 'bg-[#071014] border-[#1A2C34]' : 'bg-[#E8F5F1]/50 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setAddMode('new')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  addMode === 'new'
                    ? 'bg-[#075E54] text-white shadow'
                    : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-slate-600 hover:text-[#075E54]'
                }`}
              >
                Create New Admin
              </button>
              <button
                type="button"
                onClick={() => setAddMode('promote')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  addMode === 'promote'
                    ? 'bg-[#075E54] text-white shadow'
                    : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-slate-600 hover:text-[#075E54]'
                }`}
              >
                Promote Existing User
              </button>
            </div>

            {/* Option A: Create New Admin Form */}
            {addMode === 'new' && (
              <form onSubmit={handleCreateNewAdmin} className="space-y-4">
                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAdminForm.name}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, name: e.target.value })}
                    placeholder="e.g. Alexander Wright"
                    className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#071014] text-white border-[#1A2C34]'
                        : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={newAdminForm.email}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, email: e.target.value })}
                    placeholder="e.g. admin2@wanderlust.com"
                    className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#071014] text-white border-[#1A2C34]'
                        : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newAdminForm.password}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, password: e.target.value })}
                    placeholder="Minimum 6 characters"
                    className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#071014] text-white border-[#1A2C34]'
                        : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={newAdminForm.phone}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#071014] text-white border-[#1A2C34]'
                        : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div
                  className={`pt-3 flex items-center justify-end space-x-3 border-t ${
                    isDark ? 'border-[#1A2C34]' : 'border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setAddModalOpen(false)}
                    className={`px-4 py-2 text-xs font-bold rounded-btn transition-colors ${
                      isDark ? 'text-gray-400 hover:bg-[#071014]' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="px-5 py-2.5 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-xs rounded-btn shadow-md transition-all active:scale-95 disabled:opacity-50"
                  >
                    {creating ? 'Creating...' : 'Create Administrator'}
                  </button>
                </div>
              </form>
            )}

            {/* Option B: Promote Existing User */}
            {addMode === 'promote' && (
              <form onSubmit={handlePromoteExistingUser} className="space-y-4">
                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Select Registered Traveler to Promote
                  </label>
                  {regularUsersList.length === 0 ? (
                    <p className={`p-4 text-xs rounded-xl border text-center ${
                      isDark ? 'bg-[#071014] border-[#1A2C34] text-gray-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}>
                      All registered users are currently administrators.
                    </p>
                  ) : (
                    <select
                      value={selectedUserIdToPromote}
                      onChange={(e) => setSelectedUserIdToPromote(e.target.value)}
                      required
                      className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                        isDark
                          ? 'bg-[#071014] text-white border-[#1A2C34]'
                          : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                      }`}
                    >
                      <option value="">-- Choose a user --</option>
                      {regularUsersList.map((u) => (
                        <option key={u._id} value={u._id}>
                          {u.name} ({u.email})
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div
                  className={`pt-3 flex items-center justify-end space-x-3 border-t ${
                    isDark ? 'border-[#1A2C34]' : 'border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setAddModalOpen(false)}
                    className={`px-4 py-2 text-xs font-bold rounded-btn transition-colors ${
                      isDark ? 'text-gray-400 hover:bg-[#071014]' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating || !selectedUserIdToPromote}
                    className="px-5 py-2.5 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-xs rounded-btn shadow-md transition-all active:scale-95 disabled:opacity-50"
                  >
                    {creating ? 'Promoting...' : 'Promote to Admin'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
