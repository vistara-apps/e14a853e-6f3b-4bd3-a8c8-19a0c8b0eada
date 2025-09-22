export default function Loading() {
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-sm px-4">
        <div className="h-12 bg-coral-400/20 rounded-lg"></div>
        <div className="space-y-3">
          <div className="h-4 bg-coral-400/20 rounded w-3/4"></div>
          <div className="h-4 bg-coral-400/20 rounded w-1/2"></div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="h-8 bg-coral-400/20 rounded"></div>
          <div className="h-8 bg-coral-400/20 rounded"></div>
          <div className="h-8 bg-coral-400/20 rounded"></div>
        </div>
      </div>
    </div>
  );
}
