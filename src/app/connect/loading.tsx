export default function ConnectLoading() {
  return (
    <div className="flex-1 w-full min-h-screen bg-brand-bg flex flex-col items-center justify-center p-6">
      <div className="relative flex flex-col items-center justify-center">
        {/* Outer Pulsing Ring */}
        <div className="h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        
        <span className="mt-4 text-xs font-mono font-bold tracking-[0.2em] text-primary uppercase animate-pulse">
          Connecting
        </span>
      </div>
    </div>
  );
}
