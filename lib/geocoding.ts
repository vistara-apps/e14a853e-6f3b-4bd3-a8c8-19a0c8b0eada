import axios from 'axios';

export interface GeocodeResult {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';

/**
 * Geocode an address or location name to coordinates
 */
export async function geocodeLocation(query: string): Promise<GeocodeResult[]> {
  try {
    const response = await axios.get(`${NOMINATIM_BASE_URL}/search`, {
      params: {
        q: query,
        format: 'json',
        limit: 5,
        addressdetails: 1,
      },
      headers: {
        'User-Agent': 'VibeFinder/1.0', // Required by Nominatim
      },
    });

    return response.data.map((result: any) => ({
      name: result.display_name.split(',')[0], // Take first part as name
      address: result.display_name,
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon),
    }));
  } catch (error) {
    console.error('Error geocoding location:', error);
    return [];
  }
}

/**
 * Reverse geocode coordinates to address
 */
export async function reverseGeocode(lat: number, lng: number): Promise<GeocodeResult | null> {
  try {
    const response = await axios.get(`${NOMINATIM_BASE_URL}/reverse`, {
      params: {
        lat,
        lon: lng,
        format: 'json',
        addressdetails: 1,
      },
      headers: {
        'User-Agent': 'VibeFinder/1.0',
      },
    });

    if (response.data && response.data.display_name) {
      return {
        name: response.data.display_name.split(',')[0],
        address: response.data.display_name,
        lat: parseFloat(response.data.lat),
        lng: parseFloat(response.data.lon),
      };
    }

    return null;
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    return null;
  }
}

/**
 * Calculate distance between two points using Haversine formula
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance; // Distance in kilometers
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Get nearby locations within radius
 */
export async function getNearbyLocations(
  lat: number,
  lng: number,
  radiusKm: number = 10,
  query?: string
): Promise<GeocodeResult[]> {
  try {
    // Use Nominatim's search with bounding box
    const latOffset = radiusKm / 111; // Rough conversion km to degrees latitude
    const lngOffset = radiusKm / (111 * Math.cos(toRadians(lat))); // Adjust for longitude

    const params: any = {
      format: 'json',
      limit: 20,
      bounded: 1,
      viewbox: [
        lng - lngOffset,
        lat - latOffset,
        lng + lngOffset,
        lat + latOffset,
      ].join(','),
    };

    if (query) {
      params.q = query;
    }

    const response = await axios.get(`${NOMINATIM_BASE_URL}/search`, {
      params,
      headers: {
        'User-Agent': 'VibeFinder/1.0',
      },
    });

    return response.data
      .map((result: any) => ({
        name: result.display_name.split(',')[0],
        address: result.display_name,
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
      }))
      .filter((location: GeocodeResult) => {
        // Double-check distance calculation
        const distance = calculateDistance(lat, lng, location.lat, location.lng);
        return distance <= radiusKm;
      });
  } catch (error) {
    console.error('Error getting nearby locations:', error);
    return [];
  }
}

