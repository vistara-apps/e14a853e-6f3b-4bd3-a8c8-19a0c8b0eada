'use client';

import { useState } from 'react';
import { Search, Mic } from 'lucide-react';

export function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Sis search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-12 py-3 bg-white rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-coral-300"
        />
        <button className="absolute right-3 p-1 text-gray-500 hover:text-gray-700">
          <Mic className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
