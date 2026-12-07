import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RouteLoader } from "@/components/RouteLoader";
import { Skeleton } from "@/components/ui/skeleton";

export function PageSkeleton() {
  return (
    <div
      className="min-h-screen"
      role="status"
      aria-busy="true"
      aria-label="Loading page"
    >
      <RouteLoader />
      <Container>
        <Section className="space-y-8 pt-12 sm:pt-16">
          <div className="space-y-3">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-64 sm:w-80" />
            <Skeleton className="h-4 w-full max-w-xl" />
            <Skeleton className="h-4 w-3/4 max-w-lg" />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-4 rounded-xl border border-border/60 bg-surface p-4 sm:p-5">
              <Skeleton className="aspect-[16/10] w-full rounded-lg" />
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <div className="flex gap-1.5">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-14" />
              </div>
            </div>

            <div className="space-y-4 rounded-xl border border-border/60 bg-surface p-4 sm:p-5">
              <Skeleton className="aspect-[16/10] w-full rounded-lg" />
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-4 w-full" />
              <div className="flex gap-1.5">
                <Skeleton className="h-5 w-14" />
                <Skeleton className="h-5 w-18" />
                <Skeleton className="h-5 w-16" />
              </div>
            </div>
          </div>
        </Section>
      </Container>
    </div>
  );
}
