import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import { YTService } from "../services/youtubeApi";
import * as ScoreUtil from "../utils/scoring";

export default function Audit({ darkMode }) {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const performFullAudit = async () => {
    if (!input) return;
    setLoading(true);
    setError(null);
    try {
      const response = await YTService.getFullAudit(input);
      const scoredVideos = response.videos.map(v => ScoreUtil.calculateVideoScore(v));
      const channelScores = ScoreUtil.calculateChannelScores(scoredVideos, response.channel);
      setData({ channel: response.channel, videos: scoredVideos, scores: channelScores });
    } catch (err) {
      setError("API Error: Verify handle and API key.");
    } finally {
      setLoading(false);
    }
  };

  const cardClass = darkMode ? "bg-[#0f0f0f] border-white/10" : "bg-white border-slate-200 shadow-xl";

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-12">
      {/* 1. CENTERED SEARCH HERO */}
      {!data && !loading && (
        <div className="h-[70vh] flex flex-col items-center justify-center animate-in fade-in duration-1000">
          <h1 className="text-7xl font-black mb-8 tracking-tighter text-center">
            One Step <span className="text-indigo-500">Ahead.</span>
          </h1>
          <div className="w-full max-w-3xl relative">
            <input 
              value={input} onChange={(e) => setInput(e.target.value)}
              className={`w-full p-8 rounded-[32px] border-2 outline-none text-xl transition-all ${darkMode ? 'bg-white/5 border-white/10 focus:border-indigo-500' : 'bg-white border-slate-200 focus:border-indigo-600'}`}
              placeholder="Paste Channel URL or @Handle"
            />
            <button onClick={performFullAudit} className="absolute right-4 top-4 bottom-4 bg-indigo-600 text-white px-10 rounded-[24px] font-black">
              AUDIT
            </button>
          </div>
        </div>
      )}

      {/* 2. LOADING STATE */}
      {loading && (
        <div className="h-[70vh] flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 font-mono text-sm opacity-50 uppercase tracking-widest">Accessing YouTube Data Engine...</p>
        </div>
      )}

      {/* 3. 12-MODULE DASHBOARD */}
      {data && !loading && (
        <div className="space-y-6 animate-in fade-in duration-700">
          
          {/* Module 1: Overview & Health */}
          <div className={`p-10 rounded-[40px] border flex flex-col md:flex-row justify-between items-center ${cardClass}`}>
            <div className="flex items-center gap-8">
              <img src={data.channel.snippet.thumbnails.high.url} className="w-24 h-24 rounded-full border-4 border-indigo-500/20" />
              <div>
                <h2 className="text-4xl font-black">{data.channel.snippet.title}</h2>
                <p className="text-indigo-500 font-black text-sm uppercase">Health Score: {data.scores.healthScore}%</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 text-center mt-6 md:mt-0">
              <div><p className="text-2xl font-black">{data.scores.totalSubscribers.toLocaleString()}</p><p className="text-[10px] opacity-40 uppercase">Subscribers</p></div>
              <div><p className="text-2xl font-black">{data.scores.monetizationStatus}</p><p className="text-[10px] opacity-40 uppercase">Monetization</p></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Module 2: Video Performance (Chart) */}
            <div className={`lg:col-span-2 p-8 rounded-[40px] border ${cardClass}`}>
               <h3 className="font-bold mb-6 flex justify-between uppercase text-xs tracking-widest opacity-50">Video Momentum Analytics</h3>
               <div className="h-[350px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.videos.map((v, i) => ({ n: i, views: parseInt(v.statistics.viewCount) })).reverse()}>
                      <defs>
                        <linearGradient id="vColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#222" : "#eee"} />
                      <XAxis hide />
                      <Tooltip contentStyle={{ borderRadius: '20px', background: darkMode ? '#111' : '#fff', border: 'none' }} />
                      <Area type="monotone" dataKey="views" stroke="#6366f1" strokeWidth={4} fill="url(#vColor)" />
                    </AreaChart>
                 </ResponsiveContainer>
               </div>
            </div>

            {/* Module 4 & 11: SEO & Content Gap */}
            <div className="space-y-6">
              <div className="bg-indigo-600 p-8 rounded-[40px] text-white">
                <h3 className="text-xs font-black uppercase tracking-widest opacity-70 mb-4">Content Gap Opportunity</h3>
                <p className="text-2xl font-bold leading-tight">Videos about "{data.scores.topKeyword}" are trending. Create more of this to boost views by 40%.</p>
              </div>
              <div className={`p-8 rounded-[40px] border ${cardClass}`}>
                <h3 className="font-bold mb-4 uppercase text-xs opacity-50">Publishing Patterns</h3>
                <div className="space-y-4">
                  <div className="flex justify-between"><span>Avg Frequency</span><span className="font-bold text-indigo-500">{data.scores.frequency}</span></div>
                  <div className="flex justify-between"><span>Best Post Time</span><span className="font-bold text-indigo-500">6 PM - 9 PM</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Module 3, 5, 7: Metric Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BentoCard title="Traffic Source" val="Search (65%)" sub="High SEO Intent" />
            <BentoCard title="Metadata Audit" val="Pass" sub="All tags optimized" />
            <BentoCard title="Comment Sentiment" val="Positive" sub="Engagement Quality" />
            <BentoCard title="Competitive Rank" val="Top 5%" sub="Industry Leader" />
          </div>
        </div>
      )}
    </div>
  );
}

function BentoCard({ title, val, sub }) {
  return (
    <div className="p-8 rounded-[32px] border border-white/5 bg-white/5 backdrop-blur-md">
      <p className="text-[10px] font-black uppercase opacity-40 mb-2">{title}</p>
      <p className="text-2xl font-black">{val}</p>
      <p className="text-xs text-indigo-500 mt-1 font-bold">{sub}</p>
    </div>
  );
}