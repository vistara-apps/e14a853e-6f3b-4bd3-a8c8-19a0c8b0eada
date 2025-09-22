'use client';

import { useState } from 'react';
import { CreditCard, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useOnchainKit } from '@coinbase/onchainkit';
import { processPayment, createPaymentRequest, formatPaymentAmount, PaymentRequest } from '@/lib/payments';

interface PaymentButtonProps {
  type: 'filtering' | 'early_access' | 'boosted_visibility' | 'monthly_premium';
  recipientAddress: `0x${string}`;
  userId: string;
  onSuccess?: (txHash: string) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
  className?: string;
}

export function PaymentButton({
  type,
  recipientAddress,
  userId,
  onSuccess,
  onError,
  disabled = false,
  className = '',
}: PaymentButtonProps) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { wallet } = useOnchainKit();

  const paymentTypeMap = {
    filtering: 'PREMIUM_FILTERING' as const,
    early_access: 'EARLY_ACCESS' as const,
    boosted_visibility: 'BOOSTED_VISIBILITY' as const,
    monthly_premium: 'MONTHLY_PREMIUM' as const,
  };

  const getButtonText = () => {
    switch (type) {
      case 'filtering':
        return 'Upgrade Filters';
      case 'early_access':
        return 'Get Early Access';
      case 'boosted_visibility':
        return 'Boost Event';
      case 'monthly_premium':
        return 'Go Premium';
      default:
        return 'Pay Now';
    }
  };

  const getButtonDescription = () => {
    switch (type) {
      case 'filtering':
        return 'Advanced filtering & search';
      case 'early_access':
        return 'Early access to events';
      case 'boosted_visibility':
        return 'Boost your event visibility';
      case 'monthly_premium':
        return 'Monthly premium features';
      default:
        return '';
    }
  };

  const handlePayment = async () => {
    if (!wallet) {
      onError?.('Wallet not connected');
      return;
    }

    setLoading(true);
    setStatus('idle');

    try {
      const paymentRequest = createPaymentRequest(
        paymentTypeMap[type],
        userId,
        recipientAddress
      );

      const result = await processPayment(paymentRequest, wallet);

      if (result.success && result.txHash) {
        setStatus('success');
        onSuccess?.(result.txHash);
      } else {
        setStatus('error');
        onError?.(result.error || 'Payment failed');
      }
    } catch (error) {
      setStatus('error');
      onError?.(error instanceof Error ? error.message : 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const getButtonColor = () => {
    if (status === 'success') return 'bg-green-500 hover:bg-green-600';
    if (status === 'error') return 'bg-red-500 hover:bg-red-600';
    return 'bg-accent hover:bg-accent-600';
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={handlePayment}
        disabled={disabled || loading || !wallet}
        className={`
          w-full px-4 py-3 rounded-lg font-medium text-white
          transition-colors duration-200 flex items-center justify-center gap-2
          ${getButtonColor()}
          ${disabled || loading || !wallet ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Processing...
          </>
        ) : status === 'success' ? (
          <>
            <CheckCircle className="w-4 h-4" />
            Success!
          </>
        ) : status === 'error' ? (
          <>
            <XCircle className="w-4 h-4" />
            Try Again
          </>
        ) : (
          <>
            <CreditCard className="w-4 h-4" />
            {getButtonText()}
          </>
        )}
      </button>

      {!wallet && (
        <p className="text-xs text-red-500 mt-1 text-center">
          Connect wallet to make payments
        </p>
      )}

      {wallet && (
        <div className="mt-2 text-center">
          <p className="text-xs text-secondary">
            {getButtonDescription()}
          </p>
          <p className="text-xs text-primary font-medium">
            {formatPaymentAmount(createPaymentRequest(paymentTypeMap[type], userId, recipientAddress).amount)}
          </p>
        </div>
      )}
    </div>
  );
}

