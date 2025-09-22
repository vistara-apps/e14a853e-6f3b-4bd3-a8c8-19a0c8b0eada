export interface User {
  userId: string;
  farcasterId?: string;
  linkedWallet?: string;
  interests: string[];
  attendedEvents: string[];
  invitedEvents: string[];
  friends: string[];
  displayName?: string;
  avatar?: string;
}

export interface Event {
  eventId: string;
  eventName: string;
  description: string;
  startTime: string;
  endTime: string;
  location: {
    name: string;
    address: string;
    lat: number;
    lng: number;
  };
  category: string;
  organizerId: string;
  attendeeCount: number;
  interestedCount: number;
  imageUrl?: string;
  price?: number;
  tags: string[];
}

export interface ChatRoom {
  roomId: string;
  eventId: string;
  messages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: string;
}

export interface EventFilter {
  category?: string;
  location?: string;
  timeRange?: 'today' | 'tomorrow' | 'weekend' | 'all';
  priceRange?: 'free' | 'paid' | 'all';
}
