import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles } from 'lucide-react';

const EmptyState = ({
  icon: Icon = Compass,
  title = 'No results found',
  description = 'We could not find anything matching your criteria. Try adjusting your search filters or explore top destinations.',
  actionText = 'Explore Hotels',
  actionLink = '/hotels',
  onActionClick,
}) => {
  return (
    <div className="text-center py-16 px-4 bg-white rounded-3xl border border-[#E5E9E7] shadow-[0_4px_20px_rgba(0,0,0,0.02)] max-w-lg mx-auto my-8">
      <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 ring-8 ring-emerald-50/50">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-[#17201E] mb-2">{title}</h3>
      <p className="text-sm text-[#6B7471] mb-6 max-w-sm mx-auto leading-relaxed">
        {description}
      </p>

      {actionText && (
        actionLink ? (
          <Link to={actionLink} className="btn-primary">
            <Sparkles className="w-4 h-4 mr-2" />
            {actionText}
          </Link>
        ) : (
          <button onClick={onActionClick} className="btn-primary">
            {actionText}
          </button>
        )
      )}
    </div>
  );
};

export default EmptyState;
