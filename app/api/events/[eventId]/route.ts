import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/events/[eventId] - Get a specific event
export async function GET(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  try {
    const event = await prisma.event.findUnique({
      where: { eventId: params.eventId },
      include: {
        organizer: {
          select: {
            userId: true,
            displayName: true,
            avatar: true,
          },
        },
        attendees: {
          include: {
            user: {
              select: {
                userId: true,
                displayName: true,
                avatar: true,
              },
            },
          },
          orderBy: { joinedAt: 'desc' },
        },
        interested: {
          include: {
            user: {
              select: {
                userId: true,
                displayName: true,
                avatar: true,
              },
            },
          },
          orderBy: { expressedAt: 'desc' },
        },
        chatRoom: {
          include: {
            messages: {
              include: {
                user: {
                  select: {
                    userId: true,
                    displayName: true,
                    avatar: true,
                  },
                },
              },
              orderBy: { timestamp: 'asc' },
              take: 50, // Last 50 messages
            },
          },
        },
        _count: {
          select: {
            attendees: true,
            interested: true,
          },
        },
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: 'Event not found' },
        { status: 404 }
      );
    }

    // Transform the data to match the Event type
    const transformedEvent = {
      eventId: event.eventId,
      eventName: event.eventName,
      description: event.description,
      startTime: event.startTime.toISOString(),
      endTime: event.endTime.toISOString(),
      location: {
        name: event.locationName,
        address: event.locationAddress,
        lat: event.locationLat,
        lng: event.locationLng,
      },
      category: event.category,
      organizerId: event.organizerId,
      organizer: event.organizer,
      attendeeCount: event._count.attendees,
      interestedCount: event._count.interested,
      attendees: event.attendees.map(a => a.user),
      interested: event.interested.map(i => i.user),
      imageUrl: event.imageUrl,
      price: event.price,
      tags: event.tags,
      chatRoom: event.chatRoom ? {
        roomId: event.chatRoom.roomId,
        messages: event.chatRoom.messages.map(m => ({
          id: m.id,
          userId: m.userId,
          userName: m.user.displayName || m.userId,
          userAvatar: m.user.avatar,
          content: m.content,
          timestamp: m.timestamp.toISOString(),
        })),
      } : null,
    };

    return NextResponse.json(transformedEvent);
  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json(
      { error: 'Failed to fetch event' },
      { status: 500 }
    );
  }
}

// PUT /api/events/[eventId] - Update an event
export async function PUT(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  try {
    const body = await request.json();

    const event = await prisma.event.update({
      where: { eventId: params.eventId },
      data: {
        eventName: body.eventName,
        description: body.description,
        startTime: body.startTime ? new Date(body.startTime) : undefined,
        endTime: body.endTime ? new Date(body.endTime) : undefined,
        locationName: body.location?.name,
        locationAddress: body.location?.address,
        locationLat: body.location?.lat,
        locationLng: body.location?.lng,
        category: body.category,
        imageUrl: body.imageUrl,
        price: body.price,
        tags: body.tags,
      },
    });

    return NextResponse.json(event);
  } catch (error) {
    console.error('Error updating event:', error);
    return NextResponse.json(
      { error: 'Failed to update event' },
      { status: 500 }
    );
  }
}

// DELETE /api/events/[eventId] - Delete an event
export async function DELETE(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  try {
    await prisma.event.delete({
      where: { eventId: params.eventId },
    });

    return NextResponse.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    return NextResponse.json(
      { error: 'Failed to delete event' },
      { status: 500 }
    );
  }
}

