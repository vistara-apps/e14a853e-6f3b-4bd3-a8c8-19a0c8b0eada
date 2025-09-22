# VibeFinder - Base Mini App

Discover and connect to local events, instantly.

## Features

- 🗺️ **Real-time Event Map** - Visual discovery of nearby events
- 🎯 **Personalized Recommendations** - Events tailored to your interests
- 💬 **Event Chat Rooms** - Connect with other attendees
- 👥 **Social Discovery** - See what friends are attending
- 🔍 **Smart Filtering** - Find exactly what you're looking for

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Base Integration**: MiniKit
- **TypeScript**: Full type safety
- **Mobile-first**: Optimized for mobile experience

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   # Add your MiniKit API key
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout with providers
│   ├── page.tsx        # Main app page
│   ├── providers.tsx   # MiniKit provider setup
│   └── globals.css     # Global styles
├── components/         # Reusable UI components
│   ├── AppShell.tsx    # Main app container
│   ├── EventCard.tsx   # Event display component
│   ├── EventMap.tsx    # Interactive map view
│   └── ...
├── lib/               # Utilities and types
│   ├── types.ts       # TypeScript definitions
│   ├── utils.ts       # Helper functions
│   └── constants.ts   # App constants
```

## Key Components

### EventMap
Interactive map showing event locations with category-based markers.

### EventCard
Displays event information with social actions (interest, chat, share).

### ChatThread
Real-time chat functionality for event attendees.

### FilterTabs
Quick filtering by location, trending, friends, and saved events.

## Base Mini App Features

- **MiniKit Integration**: Seamless Base ecosystem integration
- **Social Authentication**: Farcaster-based user identity
- **Wallet Connection**: Base smart wallet integration
- **Frame Actions**: In-frame event interactions
- **Notifications**: Real-time event updates

## Development

### Adding New Features

1. Create components in `components/`
2. Add types to `lib/types.ts`
3. Update constants in `lib/constants.ts`
4. Test on mobile viewport

### Styling Guidelines

- Use Tailwind CSS classes
- Follow mobile-first approach
- Maintain coral/navy color scheme
- Ensure accessibility standards

## Deployment

The app is optimized for deployment on Vercel or similar platforms that support Next.js 15.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
