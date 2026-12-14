export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <div className="flex items-center gap-3 text-sm font-semibold text-[#10132e]/70">
        <span className="size-5 animate-spin rounded-full border-2 border-[#10132e]/20 border-t-[#d92335]" />
        Loading…
      </div>
    </div>
  );
}
