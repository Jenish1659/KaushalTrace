import { Loader2, ShieldCheck } from "lucide-react";

export default function AdminLoading() {
  return (
      <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center justify-center p-4 antialiased">
        <div className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-md">
          <div className="w-10 h-10 rounded-2xl bg-[#103B24]/10 flex items-center justify-center text-[#103B24]">
            <ShieldCheck className="w-5 h-5 text-[#C56317]" />
          </div>
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#103B24]" />
            <span className="text-xs font-bold text-[#103B24]">
              Verifying Administrator Authorization...
            </span>
          </div>
        </div>
      </div>
    );
}
