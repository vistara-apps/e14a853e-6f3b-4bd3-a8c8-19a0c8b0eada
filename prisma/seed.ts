import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { userId: 'fc_1' },
      update: {},
      create: {
        userId: 'fc_1',
        farcasterId: '1',
        displayName: 'Alice Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
        interests: ['music', 'tech', 'food'],
        friends: ['fc_2', 'fc_3'],
      },
    }),
    prisma.user.upsert({
      where: { userId: 'fc_2' },
      update: {},
      create: {
        userId: 'fc_2',
        farcasterId: '2',
        displayName: 'Bob Smith',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
        interests: ['music', 'sports', 'art'],
        friends: ['fc_1', 'fc_4'],
      },
    }),
    prisma.user.upsert({
      where: { userId: 'fc_3' },
      update: {},
      create: {
        userId: 'fc_3',
        farcasterId: '3',
        displayName: 'Carol Davis',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carol',
        interests: ['tech', 'food', 'parties'],
        friends: ['fc_1', 'fc_2'],
      },
    }),
    prisma.user.upsert({
      where: { userId: 'fc_4' },
      update: {},
      create: {
        userId: 'fc_4',
        farcasterId: '4',
        displayName: 'David Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
        interests: ['sports', 'music', 'art'],
        friends: ['fc_2'],
      },
    }),
  ]);

  console.log('✅ Created users:', users.length);

  // Create sample events
  const events = await Promise.all([
    prisma.event.upsert({
      where: { eventId: 'event_1' },
      update: {},
      create: {
        eventId: 'event_1',
        eventName: 'Summer Music Festival',
        description: 'A fantastic outdoor music festival featuring local and international artists. Come enjoy great music, food, and vibes!',
        startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000), // 10 hours later
        locationName: 'Central Park',
        locationAddress: 'Central Park, New York, NY',
        locationLat: 40.7829,
        locationLng: -73.9654,
        category: 'music',
        organizerId: 'fc_1',
        imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
        price: 0,
        tags: ['music', 'festival', 'outdoor', 'summer'],
      },
    }),
    prisma.event.upsert({
      where: { eventId: 'event_2' },
      update: {},
      create: {
        eventId: 'event_2',
        eventName: 'Tech Meetup: AI & Web3',
        description: 'Join us for an exciting discussion about the latest developments in AI and Web3 technologies. Network with fellow developers and entrepreneurs.',
        startTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000), // 3 hours later
        locationName: 'Tech Hub Downtown',
        locationAddress: '123 Tech Street, San Francisco, CA',
        locationLat: 37.7749,
        locationLng: -122.4194,
        category: 'tech',
        organizerId: 'fc_3',
        imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800',
        price: 0,
        tags: ['tech', 'ai', 'web3', 'networking'],
      },
    }),
    prisma.event.upsert({
      where: { eventId: 'event_3' },
      update: {},
      create: {
        eventId: 'event_3',
        eventName: 'Food Truck Festival',
        description: 'Taste delicious food from local food trucks. Support local businesses and enjoy a variety of cuisines in one place!',
        startTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
        endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000), // 6 hours later
        locationName: 'Riverside Park',
        locationAddress: '456 River Road, Austin, TX',
        locationLat: 30.2672,
        locationLng: -97.7431,
        category: 'food',
        organizerId: 'fc_2',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
        price: 0,
        tags: ['food', 'festival', 'local', 'outdoor'],
      },
    }),
    prisma.event.upsert({
      where: { eventId: 'event_4' },
      update: {},
      create: {
        eventId: 'event_4',
        eventName: 'Art Gallery Opening',
        description: 'Celebrate the opening of our new contemporary art exhibition. Meet the artists and enjoy wine and hors d\'oeuvres.',
        startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
        endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // 4 hours later
        locationName: 'Modern Art Gallery',
        locationAddress: '789 Art Avenue, Los Angeles, CA',
        locationLat: 34.0522,
        locationLng: -118.2437,
        category: 'art',
        organizerId: 'fc_4',
        imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        price: 15.00,
        tags: ['art', 'gallery', 'contemporary', 'wine'],
      },
    }),
  ]);

  console.log('✅ Created events:', events.length);

  // Create sample attendees and interests
  await Promise.all([
    // Event 1 attendees
    prisma.eventAttendee.create({
      data: {
        eventId: 'event_1',
        userId: 'fc_1',
        joinedAt: new Date(),
      },
    }),
    prisma.eventAttendee.create({
      data: {
        eventId: 'event_1',
        userId: 'fc_2',
        joinedAt: new Date(),
      },
    }),
    prisma.eventInterest.create({
      data: {
        eventId: 'event_1',
        userId: 'fc_3',
        expressedAt: new Date(),
      },
    }),

    // Event 2 attendees
    prisma.eventAttendee.create({
      data: {
        eventId: 'event_2',
        userId: 'fc_3',
        joinedAt: new Date(),
      },
    }),
    prisma.eventInterest.create({
      data: {
        eventId: 'event_2',
        userId: 'fc_1',
        expressedAt: new Date(),
      },
    }),

    // Event 3 attendees
    prisma.eventAttendee.create({
      data: {
        eventId: 'event_3',
        userId: 'fc_2',
        joinedAt: new Date(),
      },
    }),
    prisma.eventAttendee.create({
      data: {
        eventId: 'event_3',
        userId: 'fc_4',
        joinedAt: new Date(),
      },
    }),
  ]);

  console.log('✅ Created attendees and interests');

  // Create chat rooms for events
  await Promise.all([
    prisma.chatRoom.upsert({
      where: { eventId: 'event_1' },
      update: {},
      create: {
        roomId: 'room_event_1',
        eventId: 'event_1',
      },
    }),
    prisma.chatRoom.upsert({
      where: { eventId: 'event_2' },
      update: {},
      create: {
        roomId: 'room_event_2',
        eventId: 'event_2',
      },
    }),
  ]);

  console.log('✅ Created chat rooms');

  // Create sample chat messages
  await Promise.all([
    prisma.chatMessage.create({
      data: {
        roomId: 'room_event_1',
        userId: 'fc_1',
        content: 'Excited for the festival! Who\'s bringing their dancing shoes? 🎶',
      },
    }),
    prisma.chatMessage.create({
      data: {
        roomId: 'room_event_1',
        userId: 'fc_2',
        content: 'I\'ll be there with bells on! Can\'t wait to see the lineup.',
      },
    }),
    prisma.chatMessage.create({
      data: {
        roomId: 'room_event_2',
        userId: 'fc_3',
        content: 'Anyone interested in discussing DeFi protocols? Let\'s connect!',
      },
    }),
  ]);

  console.log('✅ Created sample chat messages');
  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

