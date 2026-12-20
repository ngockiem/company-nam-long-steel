import { Suspense } from "react";
import ScrollytellingApp from "@/components/ScrollytellingApp";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-light-surface flex items-center justify-center">
          <div className="font-mono text-mono-code uppercase tracking-widest text-light-primary">
            NAM LONG STEEL
          </div>
        </div>
      }
    >
      <ScrollytellingApp />
    </Suspense>
  );
}
