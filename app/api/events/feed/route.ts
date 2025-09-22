import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/events/feed - Get personalized event feed
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const lat = searchParams.get('lat') ? parseFloat(searchParams.get('lat')!) : null;
    const lng = searchParams.get('lng') ? parseFloat(searchParams.get('lng')!) : null;
    const radius = searchParams.get('radius') ? parseFloat(searchParams.get('radius')!) : 10; // km
    const limit = parseInt(searchParams.get('limit') || '20');

    let events;

    if (userId) {
      // Get user preferences for personalized feed
      const user = await prisma.user.findUnique({
        where: { userId },
        select: {
          interests: true,
          friends: true,
          eventAttendees: {
            select: {
              event: {
                select: {
                  category: true,
                },
              },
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

      // Get user's interest categories and friend's event interests
      const userInterests = user.interests || [];
      const friendIds = user.friends || [];

      // Get events that friends are interested in
      const friendEventIds = await prisma.eventInterest.findMany({
        where: {
          userId: { in: friendIds },
        },
        select: {
          eventId: true,
        },
        take: 10,
      });

      const friendEventIdsList = friendEventIds.map(fe => fe.eventId);

      // Build personalized query
      const whereConditions: any[] = [
        { startTime: { gte: new Date() } }, // Future events only
      ];

      // Location filter if coordinates provided
      if (lat !== null && lng !== null) {
        // Note: This is a simplified distance calculation
        // In production, you'd want to use PostGIS or similar for accurate geo queries
        whereConditions.push({
          locationLat: { gte: lat - 0.1, lte: lat + 0.1 }, // Rough approximation
          locationLng: { gte: lng - 0.1, lte: lng + 0.1 },
        });
      }

      // Interest-based filtering
      if (userInterests.length > 0) {
        whereConditions.push({
          OR: [
            { category: { in: userInterests } },
            { eventId: { in: friendEventIdsList } },
            { tags: { hasSome: userInterests } },
          ],
        });
      }

      events = await prisma.event.findMany({
        where: {
          AND: whereConditions,
        },
        include: {
          organizer: {
            select: {
              userId: true,
              displayName: true,
              avatar: true,
            },
          },
          _count: {
            select: {
              attendees: true,
              interested: true,
            },
          },
        },
        orderBy: [
          { startTime: 'asc' }, // Soonest first
        ],
        take: limit,
      });
    } else {
      // Anonymous feed - just get upcoming events
      const whereConditions: any[] = [
        { startTime: { gte: new Date() } },
      ];

      // Location filter if coordinates provided
      if (lat !== null && lng !== null) {
        whereConditions.push({
          locationLat: { gte: lat - 0.1, lte: lat + 0.1 },
          locationLng: { gte: lng - 0.1, lte: lng + 0.1 },
        });
      }

      events = await prisma.event.findMany({
        where: {
          AND: whereConditions,
        },
        include: {
          organizer: {
            select: {
              userId: true,
              displayName: true,
              avatar: true,
            },
          },
          _count: {
            select: {
              attendees: true,
              interested: true,
            },
          },
        },
        orderBy: [
          { startTime: 'asc' },
          { attendeeCount: 'desc' }, // Popular events first
        ],
        take: limit,
      });
    }

    // Transform events to match the expected format
    const transformedEvents = events.map(event => ({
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
      imageUrl: event.imageUrl,
      price: event.price,
      tags: event.tags,
    }));

    return NextResponse.json(transformedEvents);
  } catch (error) {
    console.error('Error fetching event feed:', error);
    return NextResponse.json(
      { error: 'Failed to fetch event feed' },
      { status: 500 }
    );
  }
}

