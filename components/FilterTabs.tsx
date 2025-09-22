'use client';

import { useState } from 'react';
import { FILTER_OPTIONS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function FilterTabs() {
  const [activeFilter, setActiveFilter] = useState('local');

  return (
    <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
      {FILTER_OPTIONS.map((filter) => (
        <button
          key={filter.id}
          onClick={() => setActiveFilter(filter.id)}
          className={cn(
            'flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors duration-200',
            activeFilter === filter.id
              ? 'bg-coral-500 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          )}
        >
          <span>{filter.icon}</span>
          <span className="text-sm font-medium">{filter.label}</span>
        </button>
      ))}
    </div>
  );
}
