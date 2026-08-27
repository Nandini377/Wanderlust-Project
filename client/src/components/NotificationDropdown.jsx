import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Sparkles, CheckCircle2, Tag, ArrowRight } from 'lucide-react';

const mockNotifications = [
  {
    id: 1,
    icon: Tag,
    iconBg: 'bg-purple-100 text-brand-600',
    title: 'Himachal Weekend Escape — 15% OFF',
    desc: 'Special discounts active on selected Manali & Shimla mountain resorts.',
    time: '2 hours ago',
    link: '/deals',
    unread: true,
  },
  {
    id: 2,
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100 text-emerald-600',
    title: 'Booking Confirmed!',
    desc: 'Your reservation for Snow Valley Resort (Manali) is confirmed.',
    time: '1 day ago',
    link: '/bookings',
    unread: true,
  },
  {
    id: 3,
    icon: Sparkles,
    iconBg: 'bg-amber-100 text-amber-600',
    title: 'New Punjab Heritage Stays Added',
    desc: 'Explore newly curated boutique havelis in Amritsar and Patiala.',
    time: '2 days ago',
    link: '/hotels?state=Punjab',
    unread: true,
  },
];

const NotificationDropdown = ({ isOpen, onClose }) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-borderLight p-4 z-50 animate-fadeIn"
    >
      <div className="flex items-center justify-between pb-3 border-b border-borderLight">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-brand-600" />
          <h3 className="font-semibold text-content-primary text-sm">Notifications</h3>
          <span className="px-2 py-0.5 bg-brand-100 text-brand-700 text-xs font-semibold rounded-full">
            3 New
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-xs text-brand-600 hover:text-brand-700 font-medium"
        >
          Mark all as read
        </button>
      </div>

      <div className="divide-y divide-borderLight max-h-[320px] overflow-y-auto">
        {mockNotifications.map((n) => {
          const Icon = n.icon;
          return (
            <Link
              key={n.id}
              to={n.link}
              onClick={onClose}
              className="flex items-start space-x-3 py-3 hover:bg-surface rounded-xl px-2 transition-colors group"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${n.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-content-primary group-hover:text-brand-600 transition-colors truncate">
                    {n.title}
                  </h4>
                  {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0 ml-2" />}
                </div>
                <p className="text-[11px] text-content-secondary mt-0.5 line-clamp-2 leading-relaxed">
                  {n.desc}
                </p>
                <span className="text-[10px] text-content-muted mt-1 block">{n.time}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="pt-2 border-t border-borderLight mt-2 text-center">
        <Link
          to="/deals"
          onClick={onClose}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700 inline-flex items-center space-x-1"
        >
          <span>View All Deals & Travel Alerts</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
