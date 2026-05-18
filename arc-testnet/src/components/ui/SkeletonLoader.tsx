"use client";

interface SkeletonLoaderProps {
  variant?: "text" | "card" | "circle" | "button" | "nft";
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

export default function SkeletonLoader({
  variant = "text",
  width,
  height,
  className = "",
  count = 1,
}: SkeletonLoaderProps) {
  const variants = {
    text: "h-4 rounded-lg",
    card: "h-48 rounded-3xl",
    circle: "rounded-full",
    button: "h-12 rounded-2xl w-32",
    nft: "aspect-square rounded-3xl",
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`
            shimmer-loading
            ${variants[variant]}
            ${className}
          `}
          style={{
            width: width || (variant === "circle" ? "48px" : "100%"),
            height: height || (variant === "circle" ? "48px" : undefined),
          }}
        />
      ))}
    </>
  );
}
