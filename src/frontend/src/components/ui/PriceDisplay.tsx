interface PriceDisplayProps {
  amount: bigint | number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
  xl: "text-3xl",
};

export function formatPKR(amount: bigint | number): string {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(num);
}

export default function PriceDisplay({
  amount,
  className = "",
  size = "md",
  showLabel = false,
}: PriceDisplayProps) {
  return (
    <span
      className={`font-bold text-foreground ${sizeClasses[size]} ${className}`}
    >
      {showLabel && (
        <span className="text-xs font-normal text-muted-foreground me-1">
          PKR
        </span>
      )}
      {formatPKR(amount)}
    </span>
  );
}
