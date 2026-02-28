export default function Suggestions({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="bg-[#161b22] border border-slate-800 rounded-3xl p-8 shadow-2xl mt-8">
      <h3 className="text-xl font-bold mb-6 text-white">AI Growth Suggestions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="bg-[#0a0c10] border border-slate-800 p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color}`}>{item.type}</span>
              <span className="text-[10px] text-slate-500 uppercase">{item.impact} Impact</span>
            </div>
            <h4 className="font-bold text-white mb-2">{item.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{item.advice}</p>
          </div>
        ))}
      </div>
    </div>
  );
}