export default function HighlightContentSkeleton() {
  return (
    <div
      className="
    flex gap-6 overflow-x-auto pb-4 -mx-10 px-6 md:grid md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:gap-8 md:overflow-visible md:mx-0 md:px-0 mb-10 justify-items-center
  "
    >
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="
        snap-start shrink-0
        w-65 sm:w-70
        md:w-full
        rounded-2xl shadow-xl overflow-hidden
        flex flex-col bg-white
      "
        >
          {/* Image Skeleton */}
          <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
            <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
          </div>

          {/* Content Skeleton */}
          <div className="p-5 space-y-4">
            <div className="h-5 w-2/3 bg-gray-200 rounded" />

            <div className="h-10 w-40 bg-gray-200 rounded-full mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}
