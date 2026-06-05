export const RegisterSkeleton = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10 animate-pulse">
      <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="space-y-2 text-center mb-6">
          <div className="h-8 w-40 bg-slate-200 rounded-lg mx-auto"></div>
          <div className="h-4 w-56 bg-slate-100 rounded-full mx-auto"></div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <div className="h-11 rounded-2xl bg-slate-200"></div>
          <div className="h-11 rounded-2xl bg-slate-200"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          {[1, 2].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-16 bg-slate-200 rounded"></div>
              <div className="h-12 w-full bg-slate-100 rounded-2xl"></div>
            </div>
          ))}
        </div>

        <div className="space-y-2 mb-5">
          <div className="h-4 w-16 bg-slate-200 rounded"></div>
          <div className="h-12 w-full bg-slate-100 rounded-2xl"></div>
        </div>

        <div className="space-y-2 mb-5">
          <div className="h-4 w-20 bg-slate-200 rounded"></div>
          <div className="h-12 w-full bg-slate-100 rounded-2xl"></div>
        </div>

        <div className="h-12 w-full rounded-2xl bg-slate-100 mb-5"></div>

        <div className="h-12 w-full rounded-2xl bg-slate-200 mb-5"></div>

        <div className="h-4 w-44 bg-slate-100 rounded-full mx-auto"></div>
      </div>
    </div>
  );
};
