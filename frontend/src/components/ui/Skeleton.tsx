export default function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-neutral-900/[0.06] ${className}`} />
}
