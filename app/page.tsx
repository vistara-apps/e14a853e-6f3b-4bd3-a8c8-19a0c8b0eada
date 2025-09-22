'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { EventMap } from '@/components/EventMap';
import { EventFeed } from '@/components/EventFeed';
import { SearchBar } from '@/components/SearchBar';
import { FilterTabs } from '@/components/FilterTabs';
import { LocationPermission } from '@/components/LocationPermission';
import { useAuth } from '@/components/AuthProvider';
import { useLocation } from '@/hooks/useLocation';

export default function HomePage() {
  const { user, loading: authLoading } = useAuth();
  const { location, requestLocation } = useLocation();
  const [showLocationPermission, setShowLocationPermission] = useState(false);

  // Show location permission on first visit if not authenticated
  useEffect(() => {
    if (!authLoading && !user && !location) {
      const hasSeenPermission = localStorage.getItem('vibefinder_location_prompt_shown');
      if (!hasSeenPermission) {
        setShowLocationPermission(true);
        localStorage.setItem('vibefinder_location_prompt_shown', 'true');
      }
    }
  }, [authLoading, user, location]);

  const handleLocationGranted = (locationData: { lat: number; lng: number }) => {
    console.log('Location granted:', locationData);
    setShowLocationPermission(false);
  };

  const handleLocationDenied = () => {
    console.log('Location denied');
    setShowLocationPermission(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-secondary">Loading VibeFinder...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <AppShell>
        <div className="flex flex-col h-full">
          {/* Header with search */}
          <div className="bg-gradient-to-r from-accent to-accent-600 p-4 pb-6">
            <SearchBar />
          </div>

          {/* Filter tabs */}
          <div className="bg-surface px-4 py-3 border-b border-primary-200">
            <FilterTabs />
          </div>

          {/* Main content area */}
          <div className="flex-1 relative bg-bg">
            {/* Map view */}
            <div className="h-96">
              <EventMap />
            </div>

            {/* Event feed overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-xl shadow-card">
              <EventFeed />
            </div>
          </div>
        </div>
      </AppShell>

      {/* Location permission prompt */}
      {showLocationPermission && (
        <LocationPermission
          onLocationGranted={handleLocationGranted}
          onLocationDenied={handleLocationDenied}
        />
      )}
    </>
  );
}
