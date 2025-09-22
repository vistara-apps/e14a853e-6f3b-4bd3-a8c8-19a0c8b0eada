import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getFarcasterUser, getFarcasterConnections } from '@/lib/farcaster';
import jwt from 'jsonwebtoken';

// POST /api/auth/farcaster - Authenticate with Farcaster
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fid, signature, message } = body;

    if (!fid || !signature || !message) {
      return NextResponse.json(
        { error: 'fid, signature, and message are required' },
        { status: 400 }
      );
    }

    // Verify the signature (simplified for demo)
    // In production, you'd verify this properly with Farcaster's verification service
    const isValidSignature = signature.length > 10; // Placeholder validation

    if (!isValidSignature) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // Get user data from Farcaster
    const farcasterUser = await getFarcasterUser(fid);

    if (!farcasterUser) {
      return NextResponse.json(
        { error: 'Farcaster user not found' },
        { status: 404 }
      );
    }

    const userId = `fc_${fid}`; // Create user ID from Farcaster ID

    // Check if user exists, create if not
    let user = await prisma.user.findUnique({
      where: { userId },
    });

    if (!user) {
      // Get user's connections for friend suggestions
      const following = await getFarcasterConnections(fid, 'following');

      user = await prisma.user.create({
        data: {
          userId,
          farcasterId: fid.toString(),
          displayName: farcasterUser.displayName || farcasterUser.username,
          avatar: farcasterUser.pfp,
          interests: [], // Will be set during onboarding
          friends: following.map(f => `fc_${f}`), // Convert to our user ID format
        },
      });
    } else {
      // Update user info if changed
      user = await prisma.user.update({
        where: { userId },
        data: {
          displayName: farcasterUser.displayName || farcasterUser.username,
          avatar: farcasterUser.pfp,
        },
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.userId,
        farcasterId: fid,
      },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    return NextResponse.json({
      user: {
        userId: user.userId,
        farcasterId: user.farcasterId,
        displayName: user.displayName,
        avatar: user.avatar,
        interests: user.interests,
        friends: user.friends,
      },
      token,
    });
  } catch (error) {
    console.error('Error authenticating with Farcaster:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}

// GET /api/auth/farcaster - Verify token and get user info
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authorization header required' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as any;

      const user = await prisma.user.findUnique({
        where: { userId: decoded.userId },
        select: {
          userId: true,
          farcasterId: true,
          displayName: true,
          avatar: true,
          interests: true,
          friends: true,
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ user });
    } catch (jwtError) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Error verifying token:', error);
    return NextResponse.json(
      { error: 'Verification failed' },
      { status: 500 }
    );
  }
}

