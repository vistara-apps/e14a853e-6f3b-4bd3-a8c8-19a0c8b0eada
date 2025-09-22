import { AppShell } from '@/components/AppShell';
import { EventMap } from '@/components/EventMap';
import { EventFeed } from '@/components/EventFeed';
import { SearchBar } from '@/components/SearchBar';
import { FilterTabs } from '@/components/FilterTabs';

export default function HomePage() {
  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header with search */}
        <div className="bg-gradient-to-r from-coral-400 to-coral-500 p-4 pb-6">
          <SearchBar />
        </div>

        {/* Filter tabs */}
        <div className="bg-navy-900 px-4 py-3">
          <FilterTabs />
        </div>

        {/* Main content area */}
        <div className="flex-1 relative bg-navy-900">
          {/* Map view */}
          <div className="h-96">
            <EventMap />
          </div>

          {/* Event feed overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-navy-900 rounded-t-xl">
            <EventFeed />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
