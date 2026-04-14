import { Skeleton } from "@/components/ui/skeleton";

interface LoadingSkeletonProps {
  variant?: "product-grid" | "product-card" | "list" | "detail" | "banner";
  count?: number;
}

function ProductCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden border border-border bg-card">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex items-center justify-between pt-1">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function ListRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 border-b border-border">
      <Skeleton className="w-12 h-12 rounded-lg flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
      <Skeleton className="h-8 w-20 rounded-full" />
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Skeleton className="aspect-square rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton({
  variant = "product-grid",
  count = 8,
}: LoadingSkeletonProps) {
  if (variant === "product-card") return <ProductCardSkeleton />;
  if (variant === "detail") return <DetailSkeleton />;
  if (variant === "banner")
    return <Skeleton className="w-full h-64 md:h-96 rounded-2xl" />;

  if (variant === "list") {
    return (
      <div className="divide-y divide-border rounded-xl border border-border overflow-hidden bg-card">
        {Array.from({ length: count }, (_, i) => i + 1).map((i) => (
          <ListRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  // product-grid (default)
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }, (_, i) => i + 1).map((i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
