"use client";

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-[24px] p-3 shadow-card border border-[#E5EDE8]/60">
      <div className="skeleton-mint w-full aspect-square rounded-[20px] mb-3" />
      <div className="skeleton-mint h-4 w-4/5 rounded-full mb-2" />
      <div className="skeleton-mint h-3 w-1/3 rounded-full mb-4" />
      <div className="flex items-center justify-between pt-1">
        <div className="skeleton-mint h-5 w-16 rounded-full" />
        <div className="skeleton-mint h-9 w-20 rounded-full" />
      </div>
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="bg-white rounded-[24px] p-5 shadow-card border border-[#E5EDE8]/60 space-y-4">
      <div className="flex items-center justify-between">
        <div className="skeleton-mint h-4 w-28 rounded-full" />
        <div className="skeleton-mint h-6 w-24 rounded-full" />
      </div>
      <div className="flex items-center gap-3">
        <div className="skeleton-mint w-12 h-12 rounded-2xl" />
        <div className="skeleton-mint w-12 h-12 rounded-2xl" />
        <div className="skeleton-mint w-12 h-12 rounded-2xl" />
      </div>
      <div className="flex items-center justify-between pt-2">
        <div className="skeleton-mint h-5 w-20 rounded-full" />
        <div className="flex gap-2">
          <div className="skeleton-mint h-9 w-20 rounded-full" />
          <div className="skeleton-mint h-9 w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}
