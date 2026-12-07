import { cn } from "@/lib/cn";

export interface AmbientBackgroundProps {
  className?: string;
}

/**
 * Reusable ambient SaaS background featuring a soft top radial mint-to-blue
 * glow and a subtle dot-grid texture.
 */
export function AmbientBackground({ className }: AmbientBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
        className
      )}
    >
      {/* Top radial mint-to-blue glow */}
      <div className="bg-ambient-glow absolute inset-x-0 top-0 h-[560px]" />

      {/* Subtle dot-grid texture with radial fade */}
      <div
        className="bg-dot-grid absolute inset-0 opacity-80"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, black 35%, transparent 100%)",
        }}
      />
    </div>
  );
}
