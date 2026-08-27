import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Search, Heart, Calendar } from 'lucide-react';

const EmptyState = ({
  icon: Icon = Compass,
  title = 'Nothing found here',
  description = 'Explore top-rated luxury stays and destinations around the world.',
  actionText = 'Explore Hotels',
  actionLink = '/hotels',
  onActionClick,
}) => {
  return (
    <div className="bg-white rounded-card p-10 sm:p-14 border border-borderLight shadow-subtle text-center flex flex-col items-center max-w-md mx-auto my-8 space-y-4">
      <div className="w-16 h-16 rounded-full bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-600 shadow-sm">
        <Icon className="w-8 h-8" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl font-black text-content-primary">{title}</h3>
        <p className="text-sm text-content-secondary leading-relaxed">{description}</p>
      </div>

      {actionText && (
        <div className="pt-2">
          {actionLink ? (
            <Link
              to={actionLink}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-btn shadow-sm transition-all"
            >
              <span>{actionText}</span>
            </Link>
          ) : (
            <button
              onClick={onActionClick}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-btn shadow-sm transition-all"
            >
              <span>{actionText}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
