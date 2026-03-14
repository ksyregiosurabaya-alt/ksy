export const BannerSkeleton = () => {
  return (
    <div className="relative w-full h-130 overflow-hidden bg-gray-200">
      <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/40 to-transparent" />
    </div>
  );
};
