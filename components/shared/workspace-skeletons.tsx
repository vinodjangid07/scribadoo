import React from "react";

function SkeletonBox({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-lg bg-[#EAEAE6] dark:bg-[#262626] animate-pulse motion-reduce:animate-none ${className}`}
    />
  );
}

export function DashboardOverviewSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <SkeletonBox className="h-8 w-56" />
          <SkeletonBox className="h-4 w-36" />
        </div>
        <div className="flex items-center gap-2">
          <SkeletonBox className="h-9 w-28 rounded-xl" />
          <SkeletonBox className="h-9 w-24 rounded-xl" />
          <SkeletonBox className="h-9 w-24 rounded-xl" />
        </div>
      </div>

      <section className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="px-5 py-4 border-r border-b lg:border-b-0 last:border-r-0 border-black/[0.06] dark:border-white/[0.07] space-y-2"
          >
            <SkeletonBox className="h-3.5 w-24" />
            <SkeletonBox className="h-7 w-28" />
            <SkeletonBox className="h-3 w-32" />
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <SkeletonBox className="h-4 w-40" />
              <SkeletonBox className="h-4 w-24" />
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonBox key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-4">
            <SkeletonBox className="h-4 w-36" />
            <SkeletonBox className="h-48 w-full rounded-xl" />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-4">
            <SkeletonBox className="h-4 w-44" />
            <div className="grid grid-cols-2 gap-3">
              <SkeletonBox className="h-20 rounded-xl" />
              <SkeletonBox className="h-20 rounded-xl" />
            </div>
            <SkeletonBox className="h-2 w-full rounded-full" />
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-3">
            <SkeletonBox className="h-4 w-44" />
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonBox key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface WorkspaceTableSkeletonProps {
  label: string;
  kpiCount?: number;
  rowCount?: number;
  withFilterBar?: boolean;
}

export function WorkspaceTableSkeleton({
  label,
  kpiCount = 3,
  rowCount = 6,
  withFilterBar = true,
}: WorkspaceTableSkeletonProps) {
  return (
    <div className="w-full flex flex-col gap-6" aria-busy="true" aria-label={label}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <SkeletonBox className="h-8 w-40" />
          <SkeletonBox className="h-4 w-72 max-w-full" />
        </div>
        <SkeletonBox className="h-10 w-36 rounded-xl" />
      </div>

      {kpiCount > 0 && (
        <section
          className={`bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl grid grid-cols-2 ${
            kpiCount === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3"
          } overflow-hidden`}
        >
          {Array.from({ length: kpiCount }).map((_, i) => (
            <div
              key={i}
              className="px-5 py-4 border-r border-b sm:border-b-0 last:border-r-0 border-black/[0.06] dark:border-white/[0.07] space-y-2"
            >
              <SkeletonBox className="h-3.5 w-24" />
              <SkeletonBox className="h-7 w-20" />
            </div>
          ))}
        </section>
      )}

      {withFilterBar && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <SkeletonBox className="h-10 w-full sm:w-72 rounded-xl" />
          <div className="flex items-center gap-2">
            <SkeletonBox className="h-10 w-36 rounded-xl" />
            <SkeletonBox className="h-10 w-24 rounded-xl" />
          </div>
        </div>
      )}

      <div className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between">
          <SkeletonBox className="h-4 w-32" />
          <SkeletonBox className="h-4 w-20" />
        </div>
        <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
          {Array.from({ length: rowCount }).map((_, i) => (
            <div key={i} className="px-5 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <SkeletonBox className="w-9 h-9 rounded-full shrink-0" />
                <div className="space-y-1.5">
                  <SkeletonBox className="h-4 w-40" />
                  <SkeletonBox className="h-3 w-28" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <SkeletonBox className="hidden sm:block h-4 w-24" />
                <SkeletonBox className="h-8 w-20 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BatchesGridSkeleton() {
  return (
    <div className="w-full flex flex-col gap-6" aria-busy="true" aria-label="Loading batches">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <SkeletonBox className="h-8 w-36" />
          <SkeletonBox className="h-4 w-72 max-w-full" />
        </div>
        <SkeletonBox className="h-10 w-32 rounded-xl" />
      </div>

      <section className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl grid grid-cols-1 sm:grid-cols-3 overflow-hidden">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="px-5 py-4 border-b sm:border-b-0 sm:border-r last:border-r-0 border-black/[0.06] dark:border-white/[0.07] space-y-2"
          >
            <SkeletonBox className="h-3.5 w-28" />
            <SkeletonBox className="h-7 w-24" />
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <SkeletonBox className="h-5 w-44" />
                <SkeletonBox className="h-3.5 w-28" />
              </div>
              <SkeletonBox className="w-8 h-8 rounded-lg" />
            </div>
            <SkeletonBox className="h-4 w-52" />
            <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between">
              <SkeletonBox className="h-4 w-24" />
              <SkeletonBox className="h-4 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentProfileSkeleton() {
  return (
    <div className="w-full flex flex-col gap-6" aria-busy="true" aria-label="Loading student profile">
      <SkeletonBox className="h-4 w-32" />

      <div className="bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <SkeletonBox className="w-14 h-14 rounded-full shrink-0" />
          <div className="space-y-2">
            <SkeletonBox className="h-7 w-48" />
            <SkeletonBox className="h-4 w-64" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SkeletonBox className="h-9 w-24 rounded-xl" />
          <SkeletonBox className="h-9 w-24 rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-4">
          <SkeletonBox className="h-5 w-40" />
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBox key={i} className="h-12 w-full rounded-xl" />
          ))}
        </div>

        <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#191919] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-5 space-y-4">
          <SkeletonBox className="h-5 w-36" />
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonBox key={i} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
