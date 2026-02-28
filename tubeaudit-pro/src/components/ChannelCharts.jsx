import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ChannelCharts({ videos }) {
  const data = videos.map((v) => ({
    name: v.snippet.title.substring(0, 15) + "...",
    views: parseInt(v.statistics.viewCount),
  })).reverse();

  return (
    <div className="bg-[#161b22] border border-slate-800 p-6 rounded-3xl shadow-xl">
      <h3 className="text-xl font-bold mb-6">View Momentum</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} />
            <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0a0c10', border: '1px solid #1f2937', borderRadius: '12px' }}
              itemStyle={{ color: '#6366f1' }}
            />
            <Line type="monotone" dataKey="views" stroke="#6366f1" strokeWidth={4} dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}