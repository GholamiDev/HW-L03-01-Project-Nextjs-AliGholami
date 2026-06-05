export default function TutorSkeleton() {
  return (
    <div className="w-full bg-white  rounded-2xl p-4 shadow-sm border border-slate-100 animate-pulse">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-slate-200 " />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 bg-slate-200 rounded" />
          <div className="h-3 w-24 bg-slate-200 rounded" />
        </div>
      </div>

      <div className="h-px bg-slate-100 mb-4" />

      <div className="h-10 bg-slate-100 rounded-xl" />
    </div>
  );
}
