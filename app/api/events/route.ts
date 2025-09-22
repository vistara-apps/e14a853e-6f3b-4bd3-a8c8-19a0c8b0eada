import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { Event } from '@/lib/types';

// GET /api/events - Get events with filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const location = searchParams.get('location');
    const timeRange = searchParams.get('timeRange');
    const priceRange = searchParams.get('priceRange');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Build where clause
    const where: any = {};

    if (category && category !== 'all') {
      where.category = category;
    }

    if (location) {
      where.OR = [
        { locationName: { contains: location, mode: 'insensitive' } },
        { locationAddress: { contains: location, mode: 'insensitive' } },
      ];
    }

    if (timeRange) {
      const now = new Date();
      switch (timeRange) {
        case 'today':
          where.startTime = {
            gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
            lt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
          };
          break;
        case 'tomorrow':
          where.startTime = {
            gte: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
            lt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2),
          };
          break;
        case 'weekend':
          const dayOfWeek = now.getDay();
          const daysUntilWeekend = dayOfWeek === 0 ? 0 : 6 - dayOfWeek; // 0 = Sunday
          const weekendStart = new Date(now);
          weekendStart.setDate(now.getDate() + daysUntilWeekend);
          weekendStart.setHours(0, 0, 0, 0);
          const weekendEnd = new Date(weekendStart);
          weekendEnd.setDate(weekendStart.getDate() + 2);
          weekendEnd.setHours(23, 59, 59, 999);
          where.startTime = {
            gte: weekendStart,
            lte: weekendEnd,
          };
          break;
      }
    }

    if (priceRange) {
      switch (priceRange) {
        case 'free':
          where.price = 0;
          break;
        case 'paid':
          where.price = { gt: 0 };
          break;
        // 'all' means no filter
      }
    }

    const events = await prisma.event.findMany({
      where,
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
      orderBy: { startTime: 'asc' },
      take: limit,
      skip: offset,
    });

    // Transform the data to match the Event type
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
      attendeeCount: event._count.attendees,
      interestedCount: event._count.interested,
      imageUrl: event.imageUrl,
      price: event.price,
      tags: event.tags,
    }));

    return NextResponse.json(transformedEvents);
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

// POST /api/events - Create a new event
export async function POST(request: NextRequest) {
  try {
    const body: Partial<Event> = await request.json();

    if (!body.eventId || !body.eventName || !body.organizerId) {
      return NextResponse.json(
        { error: 'eventId, eventName, and organizerId are required' },
        { status: 400 }
      );
    }

    // Verify organizer exists
    const organizer = await prisma.user.findUnique({
      where: { userId: body.organizerId },
    });

    if (!organizer) {
      return NextResponse.json(
        { error: 'Organizer not found' },
        { status: 400 }
      );
    }

    const event = await prisma.event.create({
      data: {
        eventId: body.eventId,
        eventName: body.eventName,
        description: body.description || '',
        startTime: new Date(body.startTime!),
        endTime: new Date(body.endTime!),
        locationName: body.location!.name,
        locationAddress: body.location!.address,
        locationLat: body.location!.lat,
        locationLng: body.location!.lng,
        category: body.category || 'other',
        organizerId: body.organizerId,
        imageUrl: body.imageUrl,
        price: body.price,
        tags: body.tags || [],
      },
      include: {
        organizer: {
          select: {
            userId: true,
            displayName: true,
            avatar: true,
          },
        },
      },
    });

    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

