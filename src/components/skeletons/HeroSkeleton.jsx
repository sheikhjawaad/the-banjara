import Skeleton from "../Skeleton";

export default function HeroSkeleton() {
  return (
    <section className="pt-[120px] px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Hero image / video */}
        <Skeleton className="h-[60vh] w-full rounded-2xl" />

        {/* Title */}
        <Skeleton className="h-10 w-72" />

        {/* Subtitle */}
        <Skeleton className="h-4 w-96" />

        {/* CTA */}
        <Skeleton className="h-12 w-48 rounded-full" />
      </div>
    </section>
  );
}
