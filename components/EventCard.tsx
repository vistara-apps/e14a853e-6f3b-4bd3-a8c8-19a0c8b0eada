'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Share, MapPin, Clock, Users } from 'lucide-react';
import { Event } from '@/lib/types';
import { formatDate, formatPrice, truncateText } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { UserAvatar } from './UserAvatar';

interface EventCardProps {
  event: Event;
  variant?: 'compact' | 'detailed';
}

export function EventCard({ event, variant = 'compact' }: EventCardProps) {
  const [isInterested, setIsInterested] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const handleInterest = () => {
    setIsInterested(!isInterested);
  };

  const handleShare = () => {
    // Share to Farcaster functionality would go here
    console.log('Sharing event:', event.eventName);
  };

  if (variant === 'compact') {
    return (
      <div className="bg-navy-800 rounded-lg p-4 shadow-card">
        <div className="flex items-start space-x-3">
          <UserAvatar 
            src={event.imageUrl} 
            alt={event.eventName}
            size="medium"
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-white truncate">
                  {event.eventName}
                </h3>
                <p className="text-sm text-gray-400 truncate">
                  {event.description}
                </p>
              </div>
              <button className="ml-2 text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            
            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-400">
              <span className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{formatDate(event.startTime)}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Users className="w-3 h-3" />
                <span>{event.attendeeCount}</span>
              </span>
              <span className="font-medium text-coral-400">
                {formatPrice(event.price)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-navy-800 rounded-lg overflow-hidden shadow-card">
      {/* Event image */}
      <div className="relative h-48 bg-gray-700">
        <img
          src={event.imageUrl}
          alt={event.eventName}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <button
            onClick={handleInterest}
            className={cn(
              'p-2 rounded-full transition-colors duration-200',
              isInterested ? 'bg-coral-500 text-white' : 'bg-black/50 text-white'
            )}
          >
            <Heart className={cn('w-5 h-5', isInterested && 'fill-current')} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3 bg-black/70 px-2 py-1 rounded text-sm font-medium">
          {formatPrice(event.price)}
        </div>
      </div>

      {/* Event details */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-white text-lg">
            {event.eventName}
          </h3>
          <span className="text-xs text-coral-400 font-medium">
            {formatDate(event.startTime)}
          </span>
        </div>

        <p className="text-gray-400 text-sm mb-3">
          {truncateText(event.description, 100)}
        </p>

        <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
          <span className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{event.location.name}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{event.attendeeCount} going</span>
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handleInterest}
            className={cn(
              'flex-1 py-2 px-4 rounded-lg font-medium transition-colors duration-200',
              isInterested
                ? 'bg-coral-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            )}
          >
            {isInterested ? 'Interested' : 'Interested?'}
          </button>
          
          <button
            onClick={() => setShowChat(!showChat)}
            className="p-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-200"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleShare}
            className="p-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-200"
          >
            <Share className="w-5 h-5" />
          </button>
        </div>

        {/* Chat preview */}
        {showChat && (
          <div className="mt-4 p-3 bg-navy-900 rounded-lg">
            <div className="text-sm text-gray-400 mb-2">Event Chat</div>
            <div className="space-y-2">
              <div className="text-sm">
                <span className="text-coral-400 font-medium">Sarah:</span>
                <span className="text-gray-300 ml-2">Can't wait for this! 🎉</span>
              </div>
              <div className="text-sm">
                <span className="text-blue-400 font-medium">Mike:</span>
                <span className="text-gray-300 ml-2">See you there!</span>
              </div>
            </div>
            <input
              type="text"
              placeholder="Type a message..."
              className="w-full mt-2 p-2 bg-navy-800 text-white rounded text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-coral-400"
            />
          </div>
        )}
      </div>
    </div>
  );
}
