import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { User } from '@/lib/types';

// GET /api/users - Get all users or search by query
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '50');

    let users;

    if (query) {
      // Search users by display name or farcaster ID
      users = await prisma.user.findMany({
        where: {
          OR: [
            { displayName: { contains: query, mode: 'insensitive' } },
            { farcasterId: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: limit,
        select: {
          userId: true,
          farcasterId: true,
          displayName: true,
          avatar: true,
          interests: true,
          _count: {
            select: {
              organizedEvents: true,
              eventAttendees: true,
            },
          },
        },
      });
    } else {
      // Get all users
      users = await prisma.user.findMany({
        take: limit,
        select: {
          userId: true,
          farcasterId: true,
          displayName: true,
          avatar: true,
          interests: true,
          _count: {
            select: {
              organizedEvents: true,
              eventAttendees: true,
            },
          },
        },
      });
    }

    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const body: Partial<User> = await request.json();

    if (!body.userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.create({
      data: {
        userId: body.userId,
        farcasterId: body.farcasterId,
        linkedWallet: body.linkedWallet,
        interests: body.interests || [],
        attendedEvents: body.attendedEvents || [],
        invitedEvents: body.invitedEvents || [],
        friends: body.friends || [],
        displayName: body.displayName,
        avatar: body.avatar,
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

