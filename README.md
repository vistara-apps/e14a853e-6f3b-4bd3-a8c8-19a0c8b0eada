# VibeFinder - Real-time Local Event Discovery

A Base MiniApp that helps users discover and connect to local events in real-time, powered by Farcaster social features and blockchain micro-transactions.

## 🚀 Features

### Core Features
- **Real-time Local Event Feed**: Dynamically updating list of events in your vicinity
- **Personalized Event Recommendations**: AI-powered suggestions based on interests and social connections
- **Event-Based Group Chat**: Temporary chat rooms for event attendees to coordinate
- **Friend Activity Feed**: See what events your friends are interested in
- **Social Discovery**: Connect with like-minded attendees through Farcaster integration

### Technical Features
- **Farcaster Integration**: Social features and identity verification
- **Base Blockchain**: Micro-transactions and wallet connectivity
- **Real-time WebSocket**: Live chat and event updates
- **Location Services**: GPS-based event discovery
- **Progressive Web App**: Installable mobile experience

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Real-time**: Socket.IO
- **Blockchain**: Base Network, Coinbase OnchainKit
- **Social**: Farcaster API
- **Maps**: Custom map integration
- **Deployment**: Vercel/Netlify

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL database
- Farcaster API key
- Coinbase MiniKit API key

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/e14a853e-6f3b-4bd3-a8c8-19a0c8b0eada.git
   cd e14a853e-6f3b-4bd3-a8c8-19a0c8b0eada
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/vibefinder"
   JWT_SECRET="your-jwt-secret-here"
   FARCASTER_API_KEY="your-farcaster-api-key"
   NEXT_PUBLIC_MINIKIT_API_KEY="your-minikit-api-key"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── events/       # Event management
│   │   ├── chat/         # Chat functionality
│   │   └── users/        # User management
│   ├── components/       # React components
│   ├── providers.tsx     # App providers
│   └── page.tsx          # Main page
├── components/           # Shared components
│   ├── AppShell.tsx     # Main app layout
│   ├── EventCard.tsx    # Event display component
│   ├── EventFeed.tsx    # Event list component
│   └── ...
├── hooks/               # Custom React hooks
├── lib/                 # Utility libraries
│   ├── db.ts           # Database connection
│   ├── farcaster.ts    # Farcaster API client
│   ├── geocoding.ts    # Location services
│   ├── payments.ts     # Payment utilities
│   └── websocket.ts    # WebSocket client
├── prisma/             # Database schema
└── public/            # Static assets
```

## 🎨 Design System

### Colors
- **Primary**: `hsl(210 40% 40%)`
- **Accent**: `hsl(160 70% 50%)`
- **Background**: `hsl(220 15% 95%)`
- **Surface**: `hsl(220 15% 100%)`

### Typography
- **Display**: `text-2xl font-bold`
- **Heading**: `text-xl font-semibold`
- **Body**: `text-base font-normal`
- **Caption**: `text-sm font-normal`

### Components
- `AppShell`: Main application layout
- `EventCard`: Individual event display
- `EventFeed`: Scrollable event list
- `ChatThread`: Real-time chat interface
- `UserAvatar`: User profile image
- `InterestTag`: Interest/category tags

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/farcaster` - Farcaster authentication

### Users
- `GET /api/users` - List users
- `GET /api/users/[userId]` - Get user details
- `PUT /api/users/[userId]` - Update user

### Events
- `GET /api/events` - List events with filtering
- `GET /api/events/feed` - Personalized event feed
- `GET /api/events/[eventId]` - Get event details
- `POST /api/events` - Create event
- `PUT /api/events/[eventId]` - Update event

### Chat
- `GET /api/chat/[eventId]` - Get chat messages
- `POST /api/chat/[eventId]` - Send message

## 💰 Business Model

### Micro-transactions
- **Premium Filtering**: $0.50 for advanced search and filtering
- **Early Access**: $2.00 for early event access
- **Boosted Visibility**: $5.00 for event organizers to boost visibility
- **Monthly Premium**: $9.99 for premium subscription

### Revenue Streams
- Micro-transactions via Base blockchain
- Premium subscriptions
- Advertising for local businesses
- Tokenized features and rewards

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Database Setup
1. Create PostgreSQL database (Supabase, Railway, or PlanetScale)
2. Run Prisma migrations: `npx prisma db push`
3. Update `DATABASE_URL` in environment variables

### Environment Variables for Production
```env
DATABASE_URL="your-production-database-url"
JWT_SECRET="secure-random-jwt-secret"
FARCASTER_API_KEY="your-farcaster-api-key"
NEXT_PUBLIC_MINIKIT_API_KEY="your-minikit-api-key"
NEXT_PUBLIC_APP_URL="https://your-domain.com"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Farcaster](https://farcaster.xyz) for social features
- [Base](https://base.org) for blockchain infrastructure
- [Coinbase OnchainKit](https://onchainkit.xyz) for wallet integration
- [Next.js](https://nextjs.org) for the React framework
- [Prisma](https://prisma.io) for database ORM

## 📞 Support

For support, email support@vibefinder.app or join our Discord community.

---

Built with ❤️ for the decentralized social future

