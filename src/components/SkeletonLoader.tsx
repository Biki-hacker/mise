import React from "react";

interface SkeletonLoaderProps {
  type?: "stats" | "meals" | "grocery" | "cards";
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ type = "meals" }) => {
  // Stat counts skeleton
  if (type === "stats") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-bg-surface border border-border-default rounded-2xl p-6 space-y-3">
            <div className="w-1/3 h-3 bg-bg-elevated rounded shimmer" />
            <div className="w-2/3 h-8 bg-bg-elevated rounded shimmer" />
          </div>
        ))}
      </div>
    );
  }

  // Grocery category skeleton
  if (type === "grocery") {
    return (
      <div className="bg-bg-surface border border-border-default rounded-2xl p-6 space-y-4">
        <div className="space-y-2">
          <div className="w-1/4 h-5 bg-bg-elevated rounded shimmer" />
          <div className="w-1/3 h-3 bg-bg-elevated rounded shimmer" />
        </div>
        <div className="space-y-2.5 mt-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="flex items-center gap-3 p-3 bg-bg-base border border-border-subtle rounded-xl">
              <div className="w-4 h-4 bg-bg-elevated rounded shimmer" />
              <div className="flex-1 h-4 bg-bg-elevated rounded shimmer" />
              <div className="w-16 h-4 bg-bg-elevated rounded shimmer" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-bg-surface border border-border-default rounded-2xl p-5 space-y-3">
            <div className="w-1/2 h-4 bg-bg-elevated rounded shimmer" />
            <div className="w-full h-12 bg-bg-elevated rounded shimmer" />
            <div className="w-1/3 h-4 bg-bg-elevated rounded shimmer" />
          </div>
        ))}
      </div>
    );
  }

  // Full meals detail cards skeleton
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-bg-surface border border-border-default rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="w-16 h-5 bg-bg-elevated rounded-full shimmer" />
              <div className="w-24 h-4 bg-bg-elevated rounded shimmer" />
            </div>
            <div className="w-3/4 h-6 bg-bg-elevated rounded shimmer" />
            <div className="space-y-2">
              <div className="w-full h-3 bg-bg-elevated rounded shimmer" />
              <div className="w-11/12 h-3 bg-bg-elevated rounded shimmer" />
            </div>
            <div className="flex gap-2">
              <div className="w-16 h-5 bg-bg-elevated rounded shimmer" />
              <div className="w-20 h-5 bg-bg-elevated rounded shimmer" />
              <div className="w-14 h-5 bg-bg-elevated rounded shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
