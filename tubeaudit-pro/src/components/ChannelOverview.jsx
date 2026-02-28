import React from "react";
import ScoreCard from "./ScoreCard";

export default function ChannelOverview({ channel, scores }) {
  return (
    <div className="mt-6 p-5 bg-white rounded-xl shadow-md border">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold">{channel.snippet.title}</h2>
          <p className="text-gray-600">
            Subscribers: {channel.statistics.subscriberCount} | Total Videos:{" "}
            {channel.statistics.videoCount}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
        <ScoreCard title="SEO" value={scores.seo} />
        <ScoreCard title="Engagement" value={scores.engagement} />
        <ScoreCard title="Consistency" value={scores.consistency} />
        <ScoreCard title="CTR" value={scores.ctr} />
        <ScoreCard title="Monetization" value={scores.monetization} />
      </div>
    </div>
  );
}
