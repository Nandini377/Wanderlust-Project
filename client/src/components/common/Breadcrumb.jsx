import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="flex items-center space-x-2 text-xs font-medium text-[#6B7471] mb-6 overflow-x-auto py-1">
      <Link
        to="/"
        className="flex items-center hover:text-emerald-600 transition-colors flex-shrink-0"
      >
        <Home className="w-3.5 h-3.5 mr-1" /> 
        <span>Home</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={index} className="flex items-center space-x-2 flex-shrink-0">
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            {isLast || !item.link ? (
              <span className="text-[#17201E] font-semibold truncate max-w-[200px] sm:max-w-none">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.link}
                className="hover:text-emerald-600 transition-colors"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
