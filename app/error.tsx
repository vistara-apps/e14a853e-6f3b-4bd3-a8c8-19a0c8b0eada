'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4">
      <div className="text-center space-y-4">
        <div className="text-6xl">😵</div>
        <h2 className="text-xl font-semibold text-white">
          Something went wrong!
        </h2>
        <p className="text-gray-400 max-w-md">
          We couldn't load the events. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-coral-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-coral-600 transition-colors duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
