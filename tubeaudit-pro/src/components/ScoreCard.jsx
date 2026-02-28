export default function ScoreCard({ title, value }) {
  const colorClass = value > 70 ? "bg-emerald-500" : value > 40 ? "bg-amber-500" : "bg-rose-500";
  return (
    <div className="bg-[#161b22] border border-slate-800 p-5 rounded-2xl shadow-lg hover:border-indigo-500/50 transition-all">
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{title}</p>
      <p className="text-3xl font-black text-white">{value}<span className="text-sm text-slate-600">/100</span></p>
      <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
        <div className={`h-full ${colorClass} transition-all duration-1000`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}