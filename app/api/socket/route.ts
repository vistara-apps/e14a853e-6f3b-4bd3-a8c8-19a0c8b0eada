import { NextRequest } from 'next/server';
import { Server as ServerIO } from 'socket.io';
import { Server as NetServer } from 'http';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

let io: ServerIO;

export async function GET(request: NextRequest) {
  // This is a placeholder for the Socket.IO server
  // In Next.js App Router, we need to handle WebSocket connections differently
  // This would typically be handled in a custom server or edge function

  return new Response('Socket.IO server endpoint', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}

// Socket.IO server initialization (would be in a custom server file in production)
export function initSocketServer(server: NetServer) {
  io = new ServerIO(server, {
    path: '/api/socket',
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Join event room
    socket.on('join_event_room', async (data: { eventId: string }) => {
      try {
        const { eventId } = data;

        // Verify event exists
        const event = await prisma.event.findUnique({
          where: { eventId },
        });

        if (!event) {
          socket.emit('error', { message: 'Event not found' });
          return;
        }

        socket.join(`event_${eventId}`);
        console.log(`User ${socket.id} joined event room: ${eventId}`);

        // Notify others in the room
        socket.to(`event_${eventId}`).emit('user_joined', {
          userId: socket.id,
          eventId,
          timestamp: new Date().toISOString(),
        });

        // Send recent messages to the user
        const recentMessages = await prisma.chatMessage.findMany({
          where: {
            roomId: `room_${eventId}`,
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
          take: 20,
        });

        // Reverse to get chronological order
        const messages = recentMessages.reverse().map(msg => ({
          id: msg.id,
          userId: msg.userId,
          userName: msg.user.displayName || msg.userId,
          userAvatar: msg.user.avatar,
          content: msg.content,
          timestamp: msg.timestamp.toISOString(),
        }));

        socket.emit('recent_messages', { messages });
      } catch (error) {
        console.error('Error joining event room:', error);
        socket.emit('error', { message: 'Failed to join room' });
      }
    });

    // Leave event room
    socket.on('leave_event_room', (data: { eventId: string }) => {
      const { eventId } = data;
      socket.leave(`event_${eventId}`);
      console.log(`User ${socket.id} left event room: ${eventId}`);

      // Notify others in the room
      socket.to(`event_${eventId}`).emit('user_left', {
        userId: socket.id,
        eventId,
        timestamp: new Date().toISOString(),
      });
    });

    // Send message
    socket.on('send_message', async (data: {
      eventId: string;
      message: string;
      userId: string;
      timestamp: string;
    }) => {
      try {
        const { eventId, message, userId } = data;

        // Verify user exists
        const user = await prisma.user.findUnique({
          where: { userId },
        });

        if (!user) {
          socket.emit('error', { message: 'User not found' });
          return;
        }

        // Ensure chat room exists
        let chatRoom = await prisma.chatRoom.findUnique({
          where: { eventId },
        });

        if (!chatRoom) {
          chatRoom = await prisma.chatRoom.create({
            data: {
              roomId: `room_${eventId}`,
              eventId,
            },
          });
        }

        // Save message to database
        const savedMessage = await prisma.chatMessage.create({
          data: {
            roomId: chatRoom.roomId,
            userId,
            content: message.trim(),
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

        // Broadcast to room
        const messageData = {
          id: savedMessage.id,
          userId: savedMessage.userId,
          userName: savedMessage.user.displayName || savedMessage.userId,
          userAvatar: savedMessage.user.avatar,
          content: savedMessage.content,
          timestamp: savedMessage.timestamp.toISOString(),
        };

        io.to(`event_${eventId}`).emit('new_message', messageData);
      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  return io;
}

export function getSocketServer(): ServerIO | undefined {
  return io;
}

