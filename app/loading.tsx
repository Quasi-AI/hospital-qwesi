/** Shown instantly while the next page is prepared, so a click never feels frozen. */
export default function Loading() {
  return (
    <div className="fixed inset-x-0 top-0 z-[100]" role="status" aria-label="Loading">
      <div className="h-1 w-full overflow-hidden bg-violet-100">
        <div className="h-full w-1/3 animate-pulse rounded-r bg-violet-600" style={{ animation: 'qwLoad 1s ease-in-out infinite' }} />
      </div>
      <style>{`@keyframes qwLoad{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  );
}
