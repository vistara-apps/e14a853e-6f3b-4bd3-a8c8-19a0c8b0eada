'use client';

import { MiniKitProvider } from '@coinbase/onchainkit';
import { base } from 'viem/chains';
import { AuthProvider } from '@/components/AuthProvider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MiniKitProvider
      chain={base}
      apiKey={process.env.NEXT_PUBLIC_MINIKIT_API_KEY || 'demo-key'}
    >
      <AuthProvider>
        {children}
      </AuthProvider>
    </MiniKitProvider>
  );
}
