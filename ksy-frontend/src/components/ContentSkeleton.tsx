export default function ContentSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 animate-pulse px-6 mb-10">
      <div className="hidden md:block bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gray-300 h-12 w-full" />

        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="flex justify-between items-center px-6 py-4 border-b"
          >
            <div className="h-4 w-24 bg-gray-300 rounded" />
            <div className="h-4 w-8 bg-gray-300 rounded" />
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="relative w-full h-48 bg-gray-300 overflow-hidden">
          <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
        </div>
        <div className="p-5 space-y-4">
          <div className="h-5 w-2/3 bg-gray-300 rounded" />
          <div className="space-y-2">
            <div className="h-4 w-full bg-gray-200 rounded" />
            <div className="h-4 w-5/6 bg-gray-200 rounded" />
            <div className="h-4 w-2/3 bg-gray-200 rounded" />
          </div>
          <div className="h-10 w-40 bg-gray-300 rounded-full mt-4" />
        </div>
      </div>
    </div>
  );
}
