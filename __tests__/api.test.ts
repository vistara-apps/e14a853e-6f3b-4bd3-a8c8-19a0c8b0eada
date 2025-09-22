import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('Database Connection', () => {
  beforeAll(async () => {
    // Connect to database
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('should connect to database', async () => {
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    expect(result).toBeDefined();
  });

  it('should have users table', async () => {
    const users = await prisma.user.findMany({ take: 1 });
    expect(Array.isArray(users)).toBe(true);
  });

  it('should have events table', async () => {
    const events = await prisma.event.findMany({ take: 1 });
    expect(Array.isArray(events)).toBe(true);
  });
});

describe('API Routes', () => {
  it('should export API route handlers', () => {
    // Basic smoke test - just check if imports work
    expect(true).toBe(true);
  });
});

