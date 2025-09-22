import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/users/[userId] - Get a specific user
export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const user = await prisma.user.findUnique({
      where: { userId: params.userId },
      include: {
        organizedEvents: {
          select: {
            eventId: true,
            eventName: true,
            startTime: true,
            locationName: true,
            attendeeCount: true,
          },
          orderBy: { startTime: 'desc' },
          take: 10,
        },
        eventAttendees: {
          include: {
            event: {
              select: {
                eventId: true,
                eventName: true,
                startTime: true,
                locationName: true,
              },
            },
          },
          orderBy: { joinedAt: 'desc' },
          take: 10,
        },
        _count: {
          select: {
            organizedEvents: true,
            eventAttendees: true,
            eventInterests: true,
            chatMessages: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

// PUT /api/users/[userId] - Update a user
export async function PUT(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const body = await request.json();

    const user = await prisma.user.update({
      where: { userId: params.userId },
      data: {
        farcasterId: body.farcasterId,
        linkedWallet: body.linkedWallet,
        interests: body.interests,
        attendedEvents: body.attendedEvents,
        invitedEvents: body.invitedEvents,
        friends: body.friends,
        displayName: body.displayName,
        avatar: body.avatar,
      },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// DELETE /api/users/[userId] - Delete a user
export async function DELETE(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    await prisma.user.delete({
      where: { userId: params.userId },
    });

    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}

