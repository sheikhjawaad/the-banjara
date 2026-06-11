import Skeleton from "../Skeleton";

export default function AuthSkeleton() {
  return (
    <div className="w-full max-w-xl text-center flex flex-col items-center gap-6">
      <Skeleton className="h-14 w-32" />
      <Skeleton className="h-20 w-72" />
      <Skeleton className="h-3 w-48" />

      <Skeleton className="h-10 w-64 rounded-full mt-4" />
      <Skeleton className="h-10 w-64 rounded-full" />
    </div>
  );
}
