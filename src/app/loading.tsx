export default function Loading() {
  return (
    <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-3 border-[#3A3028] border-t-[#B87333] animate-spin" />
        <p className="text-[#9A9A9A] text-sm">Loading...</p>
      </div>
    </div>
  );
}
