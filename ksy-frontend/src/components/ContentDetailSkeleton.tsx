export default function ContentDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="relative w-full h-64 md:h-80 bg-gray-300 overflow-hidden">
        <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
      </div>
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="h-8 w-2/3 bg-gray-300 rounded" />
        <div className="flex justify-between items-center">
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-4 w-40 bg-gray-200 rounded" />
        </div>
        <div className="bg-gray-100 rounded-xl p-6 space-y-4">
          <div className="space-y-3">
            <div className="h-4 w-full bg-gray-200 rounded" />
            <div className="h-4 w-[95%] bg-gray-200 rounded" />
            <div className="h-4 w-[90%] bg-gray-200 rounded" />
            <div className="h-4 w-[85%] bg-gray-200 rounded" />
            <div className="h-4 w-[92%] bg-gray-200 rounded" />
          </div>
          <div className="h-4" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-gray-200 rounded" />
            <div className="h-4 w-[93%] bg-gray-200 rounded" />
            <div className="h-4 w-[88%] bg-gray-200 rounded" />
            <div className="h-4 w-[80%] bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}
