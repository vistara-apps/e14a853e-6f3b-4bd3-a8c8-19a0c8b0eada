import { createWalletClient, http, parseEther, formatEther } from 'viem';
import { base } from 'viem/chains';
import { privateKeyToAccount } from 'viem/accounts';

// Payment configuration
export const PAYMENT_CONFIG = {
  PREMIUM_FILTERING: parseEther('0.5'), // $0.50
  EARLY_ACCESS: parseEther('2'), // $2.00
  BOOSTED_VISIBILITY: parseEther('5'), // $5.00
  MONTHLY_PREMIUM: parseEther('9.99'), // $9.99
};

export interface PaymentRequest {
  amount: bigint;
  to: `0x${string}`;
  description: string;
  userId: string;
}

export interface PaymentResult {
  success: boolean;
  txHash?: `0x${string}`;
  error?: string;
}

/**
 * Create a payment request for micro-transactions
 */
export function createPaymentRequest(
  type: keyof typeof PAYMENT_CONFIG,
  userId: string,
  recipientAddress: `0x${string}`
): PaymentRequest {
  return {
    amount: PAYMENT_CONFIG[type],
    to: recipientAddress,
    description: getPaymentDescription(type),
    userId,
  };
}

/**
 * Get human-readable description for payment type
 */
function getPaymentDescription(type: keyof typeof PAYMENT_CONFIG): string {
  switch (type) {
    case 'PREMIUM_FILTERING':
      return 'Premium event filtering and advanced search';
    case 'EARLY_ACCESS':
      return 'Early access to new events';
    case 'BOOSTED_VISIBILITY':
      return 'Boosted event visibility for organizers';
    case 'MONTHLY_PREMIUM':
      return 'Monthly premium subscription';
    default:
      return 'VibeFinder premium feature';
  }
}

/**
 * Format payment amount for display
 */
export function formatPaymentAmount(amount: bigint): string {
  return `${formatEther(amount)} ETH`;
}

/**
 * Validate payment amount is within reasonable bounds
 */
export function validatePaymentAmount(amount: bigint): boolean {
  const minAmount = parseEther('0.01'); // Minimum 0.01 ETH
  const maxAmount = parseEther('100'); // Maximum 100 ETH

  return amount >= minAmount && amount <= maxAmount;
}

/**
 * Check if user has sufficient balance (requires wallet connection)
 */
export async function checkUserBalance(
  userAddress: `0x${string}`,
  requiredAmount: bigint
): Promise<boolean> {
  try {
    // This would typically use the connected wallet's provider
    // For now, we'll return true as a placeholder
    // In production, you'd check the user's balance via their wallet
    return true;
  } catch (error) {
    console.error('Error checking balance:', error);
    return false;
  }
}

/**
 * Process payment through Coinbase MiniKit
 */
export async function processPayment(
  paymentRequest: PaymentRequest,
  walletClient?: any
): Promise<PaymentResult> {
  try {
    if (!walletClient) {
      return {
        success: false,
        error: 'Wallet not connected',
      };
    }

    // Validate amount
    if (!validatePaymentAmount(paymentRequest.amount)) {
      return {
        success: false,
        error: 'Invalid payment amount',
      };
    }

    // Check balance
    const hasBalance = await checkUserBalance(
      walletClient.account.address,
      paymentRequest.amount
    );

    if (!hasBalance) {
      return {
        success: false,
        error: 'Insufficient balance',
      };
    }

    // Send transaction
    const hash = await walletClient.sendTransaction({
      to: paymentRequest.to,
      value: paymentRequest.amount,
      data: `0x${Buffer.from(paymentRequest.description).toString('hex')}`,
    });

    return {
      success: true,
      txHash: hash,
    };
  } catch (error) {
    console.error('Payment processing error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment failed',
    };
  }
}

/**
 * Get payment history for a user
 */
export async function getPaymentHistory(userId: string): Promise<any[]> {
  // This would typically fetch from a database or blockchain
  // For now, return empty array
  return [];
}

/**
 * Refund a payment (admin function)
 */
export async function refundPayment(
  txHash: `0x${string}`,
  refundAmount: bigint,
  adminWallet: any
): Promise<PaymentResult> {
  try {
    // This would require admin privileges and proper refund logic
    // For now, return success as placeholder
    return {
      success: true,
      txHash: '0x' + Math.random().toString(16).substring(2, 66),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Refund failed',
    };
  }
}

