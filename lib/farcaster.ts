import axios from 'axios';

const FARCASTER_API_BASE = 'https://api.farcaster.xyz';
const FARCASTER_HUB_BASE = 'https://api.hub.wevm.dev'; // Example hub endpoint

export interface FarcasterUser {
  fid: number;
  username: string;
  displayName?: string;
  pfp?: string;
  bio?: string;
  verified: boolean;
}

export interface FarcasterCast {
  hash: string;
  text: string;
  timestamp: string;
  author: {
    fid: number;
    username: string;
    displayName?: string;
  };
}

/**
 * Get user profile from Farcaster
 */
export async function getFarcasterUser(fid: number): Promise<FarcasterUser | null> {
  try {
    const response = await axios.get(`${FARCASTER_API_BASE}/v2/user`, {
      params: { fid },
      headers: {
        'Authorization': `Bearer ${process.env.FARCASTER_API_KEY}`,
      },
    });

    if (response.data.result?.user) {
      const user = response.data.result.user;
      return {
        fid: user.fid,
        username: user.username,
        displayName: user.displayName,
        pfp: user.pfp?.url,
        bio: user.profile?.bio?.text,
        verified: user.verifierAddresses?.length > 0,
      };
    }

    return null;
  } catch (error) {
    console.error('Error fetching Farcaster user:', error);
    return null;
  }
}

/**
 * Get user's followers/following
 */
export async function getFarcasterConnections(fid: number, type: 'followers' | 'following' = 'following'): Promise<number[]> {
  try {
    const endpoint = type === 'followers' ? 'followers' : 'following';
    const response = await axios.get(`${FARCASTER_API_BASE}/v2/${endpoint}`, {
      params: { fid, limit: 100 },
      headers: {
        'Authorization': `Bearer ${process.env.FARCASTER_API_KEY}`,
      },
    });

    if (response.data.result?.users) {
      return response.data.result.users.map((user: any) => user.fid);
    }

    return [];
  } catch (error) {
    console.error(`Error fetching Farcaster ${type}:`, error);
    return [];
  }
}

/**
 * Search for users by username
 */
export async function searchFarcasterUsers(query: string): Promise<FarcasterUser[]> {
  try {
    const response = await axios.get(`${FARCASTER_API_BASE}/v2/user/search`, {
      params: { q: query, limit: 20 },
      headers: {
        'Authorization': `Bearer ${process.env.FARCASTER_API_KEY}`,
      },
    });

    if (response.data.result?.users) {
      return response.data.result.users.map((user: any) => ({
        fid: user.fid,
        username: user.username,
        displayName: user.displayName,
        pfp: user.pfp?.url,
        bio: user.profile?.bio?.text,
        verified: user.verifierAddresses?.length > 0,
      }));
    }

    return [];
  } catch (error) {
    console.error('Error searching Farcaster users:', error);
    return [];
  }
}

/**
 * Get recent casts from a user
 */
export async function getUserCasts(fid: number, limit: number = 10): Promise<FarcasterCast[]> {
  try {
    const response = await axios.get(`${FARCASTER_API_BASE}/v2/casts`, {
      params: { fid, limit },
      headers: {
        'Authorization': `Bearer ${process.env.FARCASTER_API_KEY}`,
      },
    });

    if (response.data.result?.casts) {
      return response.data.result.casts.map((cast: any) => ({
        hash: cast.hash,
        text: cast.text,
        timestamp: cast.timestamp,
        author: {
          fid: cast.author.fid,
          username: cast.author.username,
          displayName: cast.author.displayName,
        },
      }));
    }

    return [];
  } catch (error) {
    console.error('Error fetching user casts:', error);
    return [];
  }
}

/**
 * Verify Farcaster signature (for authentication)
 */
export async function verifyFarcasterSignature(
  message: string,
  signature: string,
  fid: number
): Promise<boolean> {
  try {
    // This would typically involve calling a Farcaster verification endpoint
    // For now, we'll implement a basic verification
    // In production, you'd want to use proper cryptographic verification

    // Placeholder implementation - in real app, verify against Farcaster's verification service
    return signature.length > 0 && fid > 0;
  } catch (error) {
    console.error('Error verifying Farcaster signature:', error);
    return false;
  }
}

