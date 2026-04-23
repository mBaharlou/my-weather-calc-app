export function WeatherSkeleton({ dark }: { dark: boolean }) {
  const block = dark ? "bg-white/10" : "bg-sky-100";

  return (
    <div className="space-y-8">
      <div className={`h-96 animate-pulse rounded-[2rem] ${block}`} />
      <div className="grid gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className={`h-40 animate-pulse rounded-3xl ${block}`} />
        ))}
      </div>
      <div className={`h-56 animate-pulse rounded-[2rem] ${block}`} />
    </div>
  );
}
