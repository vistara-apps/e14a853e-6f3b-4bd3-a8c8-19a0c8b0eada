'use client';

import { useState } from 'react';
import { MapPin, AlertCircle, CheckCircle } from 'lucide-react';
import { useLocation } from '@/hooks/useLocation';

interface LocationPermissionProps {
  onLocationGranted?: (location: { lat: number; lng: number }) => void;
  onLocationDenied?: () => void;
}

export function LocationPermission({
  onLocationGranted,
  onLocationDenied
}: LocationPermissionProps) {
  const { location, error, loading, permission, requestLocation } = useLocation();
  const [showPrompt, setShowPrompt] = useState(false);

  const handleRequestLocation = () => {
    requestLocation();
    setShowPrompt(false);
  };

  const handleSkip = () => {
    setShowPrompt(false);
    onLocationDenied?.();
  };

  // Show prompt if permission is not determined yet
  if (permission === null && !showPrompt) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-surface rounded-xl p-6 max-w-sm w-full mx-4">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-accent" />
            <h3 className="text-lg font-semibold text-primary">Enable Location</h3>
          </div>

          <p className="text-secondary mb-6">
            Allow location access to discover events near you and get personalized recommendations.
          </p>

          <div className="flex gap-3">
            <button
              onClick={handleSkip}
              className="flex-1 px-4 py-2 text-secondary border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
            >
              Skip
            </button>
            <button
              onClick={() => setShowPrompt(true)}
              className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
            >
              Enable
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show detailed permission prompt
  if (showPrompt && permission !== 'granted') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-surface rounded-xl p-6 max-w-sm w-full mx-4">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-accent" />
            <h3 className="text-lg font-semibold text-primary">Location Permission</h3>
          </div>

          <p className="text-secondary mb-6">
            Your browser will ask for location permission. This helps us show you relevant events nearby.
          </p>

          <div className="bg-primary-50 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-primary-700">
                <p className="font-medium mb-1">Privacy First</p>
                <p>Your location is only used to find events and is never stored permanently.</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSkip}
              className="flex-1 px-4 py-2 text-secondary border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
            >
              Not Now
            </button>
            <button
              onClick={handleRequestLocation}
              disabled={loading}
              className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Requesting...' : 'Allow Location'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-surface rounded-xl p-6 max-w-sm w-full mx-4">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-red-500" />
            <h3 className="text-lg font-semibold text-primary">Location Error</h3>
          </div>

          <p className="text-secondary mb-6">
            {error.message}
          </p>

          <div className="flex gap-3">
            <button
              onClick={handleSkip}
              className="flex-1 px-4 py-2 text-secondary border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
            >
              Continue
            </button>
            <button
              onClick={handleRequestLocation}
              className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show success state
  if (location) {
    // Call the callback and hide the component
    onLocationGranted?.(location);
    return null;
  }

  // Show loading state
  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-surface rounded-xl p-6 max-w-sm w-full mx-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <h3 className="text-lg font-semibold text-primary">Getting Location</h3>
          </div>

          <p className="text-secondary">
            Finding your location to show nearby events...
          </p>
        </div>
      </div>
    );
  }

  return null;
}

