import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import { AdminThemeProvider, useAdminTheme } from '../context/AdminThemeContext';

const AdminLayoutContent = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { isDark } = useAdminTheme();
  const location = useLocation();

  const getPageTitle = (path) => {
    if (path.includes('/admin/hotels/new')) return 'Add New Hotel';
    if (path.includes('/admin/hotels/') && path.includes('/edit')) return 'Edit Hotel';
    if (path.includes('/admin/hotels')) return 'Hotel Inventory Management';
    if (path.includes('/admin/bookings')) return 'Customer Bookings';
    if (path.includes('/admin/users')) return 'User & Role Management';
    if (path.includes('/admin/destinations')) return 'Destinations Catalog';
    if (path.includes('/admin/travel-lists')) return 'Travel Lists Management';
    if (path.includes('/admin/reviews')) return 'Review Moderation';
    if (path.includes('/admin/settings')) return 'Platform Settings';
    return 'Admin Executive Dashboard';
  };

  const title = getPageTitle(location.pathname);

  return (
    <div
      className={`min-h-screen flex transition-colors duration-200 ${
        isDark ? 'bg-[#071014] text-gray-100' : 'bg-[#F8FAF9] text-slate-900'
      }`}
    >
      <AdminSidebar
        isMobileOpen={mobileSidebarOpen}
        setIsMobileOpen={setMobileSidebarOpen}
      />

      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        <AdminNavbar
          title={title}
          onMenuClick={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const AdminLayout = () => {
  return (
    <AdminThemeProvider>
      <AdminLayoutContent />
    </AdminThemeProvider>
  );
};

export default AdminLayout;
