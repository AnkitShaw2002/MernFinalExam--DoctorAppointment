import type {
  PageSkeletonProps,
  SkeletonProps,
  TableSkeletonProps,
} from "@/features/typescript/interface/component.interface";

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-muted ${className}`}
    />
  );
}

export function SkeletonCard({ className = "" }: SkeletonProps) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 ${className}`}>
      <Skeleton className="h-3 w-28" />
      <Skeleton className="mt-3 h-7 w-16" />
    </div>
  );
}

export function TableSkeleton({ rows = 6, columns = 6 }: TableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, row) => (
        <tr key={row} className="border-b border-border last:border-0">
          {Array.from({ length: columns }).map((__, col) => (
            <td key={col} className="px-5 py-4">
              <Skeleton className="h-3.5 w-full max-w-32" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function PageSkeleton({
  title = true,
  cards = 3,
  columns = 6,
  rows = 6,
}: PageSkeletonProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-6 py-8">
      <div>
        {title && <Skeleton className="h-6 w-44" />}
        <Skeleton className="mt-2 h-3 w-60" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: cards }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex justify-between border-b border-border px-5 py-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-9 w-64 rounded-lg" />
        </div>
        <table className="w-full">
          <tbody>
            <TableSkeleton rows={rows} columns={columns} />
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PageSkeleton;
