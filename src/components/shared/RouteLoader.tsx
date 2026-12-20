import { Suspense, type ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface RouteLoaderProps {
  children: ReactNode;
}

export default function RouteLoader({ children }: RouteLoaderProps) {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-[60vh] items-center justify-center"
          role="status"
          aria-label="Loading page"
        >
          <Loader2 className="size-8 animate-spin text-primary" />
          <span className="sr-only">Loading page...</span>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}