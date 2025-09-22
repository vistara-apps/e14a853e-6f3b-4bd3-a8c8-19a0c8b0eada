import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/chat/[eventId] - Get chat messages for an event
export async function GET(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50');
    const before = searchParams.get('before'); // Message ID to get messages before

    // First, ensure chat room exists for this event
    let chatRoom = await prisma.chatRoom.findUnique({
      where: { eventId: params.eventId },
    });

    if (!chatRoom) {
      // Create chat room if it doesn't exist
      chatRoom = await prisma.chatRoom.create({
        data: {
          roomId: `room_${params.eventId}`,
          eventId: params.eventId,
        },
      });
    }

    // Get messages
    const messages = await prisma.chatMessage.findMany({
      where: {
        roomId: chatRoom.roomId,
        ...(before && { id: { lt: before } }),
      },
      include: {
        user: {
          select: {
            userId: true,
            displayName: true,
            avatar: true,
          },
        },
      },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });

    // Reverse to get chronological order
    const reversedMessages = messages.reverse().map(message => ({
      id: message.id,
      userId: message.userId,
      userName: message.user.displayName || message.userId,
      userAvatar: message.user.avatar,
      content: message.content,
      timestamp: message.timestamp.toISOString(),
    }));

    return NextResponse.json({
      roomId: chatRoom.roomId,
      messages: reversedMessages,
    });
  } catch (error) {
    console.error('Error fetching chat messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chat messages' },
      { status: 500 }
    );
  }
}

// POST /api/chat/[eventId] - Send a message to event chat
export async function POST(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  try {
    const body = await request.json();
    const { userId, content } = body;

    if (!userId || !content) {
      return NextResponse.json(
        { error: 'userId and content are required' },
        { status: 400 }
      );
    }

    // Verify user exists
    const user = await prisma.user.findUnique({
      where: { userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Ensure chat room exists
    let chatRoom = await prisma.chatRoom.findUnique({
      where: { eventId: params.eventId },
    });

    if (!chatRoom) {
      chatRoom = await prisma.chatRoom.create({
        data: {
          roomId: `room_${params.eventId}`,
          eventId: params.eventId,
        },
      });
    }

    // Create message
    const message = await prisma.chatMessage.create({
      data: {
        roomId: chatRoom.roomId,
        userId,
        content: content.trim(),
      },
      include: {
        user: {
          select: {
            userId: true,
            displayName: true,
            avatar: true,
          },
        },
      },
    });

    const transformedMessage = {
      id: message.id,
      userId: message.userId,
      userName: message.user.displayName || message.userId,
      userAvatar: message.user.avatar,
      content: message.content,
      timestamp: message.timestamp.toISOString(),
    };

    return NextResponse.json(transformedMessage, { status: 201 });
  } catch (error) {
    console.error('Error sending chat message:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

