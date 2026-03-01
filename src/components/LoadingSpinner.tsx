/**
 * LoadingSpinner - Simple loading indicator for async data.
 */

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative">
        <div className="w-10 h-10 border-4 border-gray-700 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    </div>
  );
}
