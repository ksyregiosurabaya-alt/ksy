export const BookSkeleton = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-50 w-40 md:h-100 md:w-full overflow-hidden bg-gray-200 rounded-lg">
        <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
      </div>
      <div className="relative w-full h-4 overflow-hidden bg-gray-200 rounded">
        <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
      </div>
      <div className="relative w-full h-10 overflow-hidden bg-gray-200 rounded-full">
        <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
      </div>
    </div>
  );
};
