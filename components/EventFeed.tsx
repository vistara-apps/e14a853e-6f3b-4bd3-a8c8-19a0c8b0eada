'use client';

import { useState } from 'react';
import { MOCK_EVENTS } from '@/lib/constants';
import { EventCard } from './EventCard';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function EventFeed() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={cn(
      'transition-all duration-300 ease-out',
      isExpanded ? 'h-96' : 'h-48'
    )}>
      {/* Handle */}
      <div className="flex justify-center py-2">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-12 h-1 bg-gray-600 rounded-full"
        />
      </div>

      {/* Event cards */}
      <div className="px-4 pb-20 space-y-4 overflow-y-auto h-full">
        {MOCK_EVENTS.map((event) => (
          <EventCard key={event.eventId} event={event} variant="compact" />
        ))}
        
        {/* Add new event button */}
        <button className="w-full bg-coral-500 text-white py-4 rounded-lg font-medium hover:bg-coral-600 transition-colors duration-200">
          Find Next Event
        </button>
      </div>
    </div>
  );
}
