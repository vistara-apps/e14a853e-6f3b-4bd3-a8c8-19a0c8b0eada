'use client';

import { useState, useEffect, useCallback } from 'react';
import { Event } from '@/lib/types';

export interface EventFilters {
  category?: string;
  location?: string;
  timeRange?: 'today' | 'tomorrow' | 'weekend' | 'all';
  priceRange?: 'free' | 'paid' | 'all';
}

export function useEvents(userId?: string) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<EventFilters>({});

  const fetchEvents = useCallback(async (customFilters?: EventFilters) => {
    setLoading(true);
    setError(null);

    try {
      const activeFilters = customFilters || filters;
      const params = new URLSearchParams();

      if (activeFilters.category && activeFilters.category !== 'all') {
        params.append('category', activeFilters.category);
      }
      if (activeFilters.location) {
        params.append('location', activeFilters.location);
      }
      if (activeFilters.timeRange && activeFilters.timeRange !== 'all') {
        params.append('timeRange', activeFilters.timeRange);
      }
      if (activeFilters.priceRange && activeFilters.priceRange !== 'all') {
        params.append('priceRange', activeFilters.priceRange);
      }

      const response = await fetch(`/api/events?${params.toString()}`);

      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }

      const data = await response.json();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchEventFeed = useCallback(async (lat?: number, lng?: number) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      if (userId) {
        params.append('userId', userId);
      }
      if (lat && lng) {
        params.append('lat', lat.toString());
        params.append('lng', lng.toString());
        params.append('radius', '10'); // 10km radius
      }

      const response = await fetch(`/api/events/feed?${params.toString()}`);

      if (!response.ok) {
        throw new Error('Failed to fetch event feed');
      }

      const data = await response.json();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const getEventById = useCallback(async (eventId: string): Promise<Event | null> => {
    try {
      const response = await fetch(`/api/events/${eventId}`);

      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        throw new Error('Failed to fetch event');
      }

      const data = await response.json();
      return data;
    } catch (err) {
      console.error('Error fetching event:', err);
      return null;
    }
  }, []);

  const createEvent = useCallback(async (eventData: Partial<Event>): Promise<Event | null> => {
    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });

      if (!response.ok) {
        throw new Error('Failed to create event');
      }

      const data = await response.json();
      // Refresh events list
      fetchEvents();
      return data;
    } catch (err) {
      console.error('Error creating event:', err);
      return null;
    }
  }, [fetchEvents]);

  const updateEvent = useCallback(async (eventId: string, updates: Partial<Event>): Promise<boolean> => {
    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Failed to update event');
      }

      // Refresh events list
      fetchEvents();
      return true;
    } catch (err) {
      console.error('Error updating event:', err);
      return false;
    }
  }, [fetchEvents]);

  const rsvpToEvent = useCallback(async (eventId: string, userId: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/events/${eventId}/rsvp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      });

      if (!response.ok) {
        throw new Error('Failed to RSVP to event');
      }

      // Refresh events list to update counts
      fetchEvents();
      return true;
    } catch (err) {
      console.error('Error RSVPing to event:', err);
      return false;
    }
  }, [fetchEvents]);

  const expressInterest = useCallback(async (eventId: string, userId: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/events/${eventId}/interest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      });

      if (!response.ok) {
        throw new Error('Failed to express interest');
      }

      // Refresh events list to update counts
      fetchEvents();
      return true;
    } catch (err) {
      console.error('Error expressing interest:', err);
      return false;
    }
  }, [fetchEvents]);

  // Auto-fetch events on mount
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return {
    events,
    loading,
    error,
    filters,
    setFilters,
    fetchEvents,
    fetchEventFeed,
    getEventById,
    createEvent,
    updateEvent,
    rsvpToEvent,
    expressInterest,
  };
}

