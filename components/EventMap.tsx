'use client';

import { MOCK_EVENTS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function EventMap() {
  return (
    <div className="relative w-full h-full bg-navy-800 overflow-hidden">
      {/* Map background pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 400 400">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Event markers */}
      <div className="absolute inset-0 p-4">
        {/* Sample event markers positioned across the map */}
        <div className="absolute top-16 left-12">
          <EventMarker event={MOCK_EVENTS[0]} />
        </div>
        <div className="absolute top-24 right-16">
          <EventMarker event={MOCK_EVENTS[1]} />
        </div>
        <div className="absolute bottom-32 left-20">
          <EventMarker event={MOCK_EVENTS[2]} />
        </div>
        <div className="absolute top-32 left-1/2 transform -translate-x-1/2">
          <EventMarker event={MOCK_EVENTS[0]} featured />
        </div>
        <div className="absolute bottom-24 right-12">
          <EventMarker event={MOCK_EVENTS[1]} />
        </div>
        <div className="absolute top-20 left-1/3">
          <EventMarker event={MOCK_EVENTS[2]} />
        </div>
      </div>
    </div>
  );
}

interface EventMarkerProps {
  event: typeof MOCK_EVENTS[0];
  featured?: boolean;
}

function EventMarker({ event, featured }: EventMarkerProps) {
  const getMarkerColor = (category: string) => {
    switch (category) {
      case 'party': return 'bg-coral-500';
      case 'music': return 'bg-purple-500';
      case 'tech': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="relative animate-fade-in">
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg cursor-pointer transform hover:scale-110 transition-transform duration-200',
        getMarkerColor(event.category)
      )}>
        {event.category === 'party' && '🎉'}
        {event.category === 'music' && '🎵'}
        {event.category === 'tech' && '💻'}
      </div>
      
      {featured && (
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-navy-900 px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
          Party 🎉
        </div>
      )}
    </div>
  );
}
