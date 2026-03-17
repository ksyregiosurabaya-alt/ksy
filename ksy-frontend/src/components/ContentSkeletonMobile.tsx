export default function ContentSkeletonMobile() {
  return (
    <div className="px-4 pb-6 animate-pulse space-y-6">
      <div className="h-12 w-full bg-gray-300 rounded-full" />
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
          <div className="h-10 w-full bg-gray-300 rounded-full" />
        </div>
      </div>
    </div>
  );
}
