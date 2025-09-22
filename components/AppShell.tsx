'use client';

import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className={cn(
      'min-h-screen bg-navy-900 text-white',
      'max-w-md mx-auto relative',
      'overflow-hidden',
      className
    )}>
      {children}
      
      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-navy-800 border-t border-gray-700">
        <div className="flex items-center justify-around py-2">
          <button className="flex flex-col items-center p-2 text-coral-400">
            <div className="w-6 h-6 mb-1">🏠</div>
          </button>
          <button className="flex flex-col items-center p-2 text-gray-400">
            <div className="w-6 h-6 mb-1">🔍</div>
          </button>
          <button className="flex flex-col items-center p-2 text-gray-400">
            <div className="w-6 h-6 mb-1">💬</div>
          </button>
          <button className="flex flex-col items-center p-2 text-gray-400">
            <div className="w-6 h-6 mb-1">👤</div>
          </button>
        </div>
      </nav>
    </div>
  );
}
