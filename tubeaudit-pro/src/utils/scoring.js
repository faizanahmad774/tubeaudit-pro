export function calculateVideoScore(video) {
  const stats = video?.statistics || {};
  const snippet = video?.snippet || {};
  
  const views = parseInt(stats.viewCount || 0);
  const likes = parseInt(stats.likeCount || 0);
  const comments = parseInt(stats.commentCount || 0);
  
  // Engagement Quality (Requirement 7)
  const engagementRate = views > 0 ? ((likes + comments) / views) * 100 : 0;
  
  // Metadata Audit (Requirement 5)
  const tagCount = snippet.tags?.length || 0;
  const descLength = snippet.description?.length || 0;
  const seoScore = Math.min(((tagCount / 20) * 50) + ((descLength / 500) * 50), 100);

  return {
    ...video,
    engagementRate: engagementRate.toFixed(2),
    seoScore: Math.round(seoScore),
    sentiment: engagementRate > 4 ? "Positive" : engagementRate > 1.5 ? "Neutral" : "Critical"
  };
}

export function calculateChannelScores(videos, channel) {
  if (!videos.length || !channel) return null;
  
  const stats = channel.statistics;
  const subs = parseInt(stats.subscriberCount || 0);
  
  // Publishing Patterns (Requirement 12)
  const dates = videos.map(v => new Date(v.snippet.publishedAt).getTime());
  const avgDiff = (dates[0] - dates[dates.length-1]) / (1000 * 60 * 60 * 24 * videos.length);

  return {
    totalSubscribers: subs,
    totalViews: parseInt(stats.viewCount || 0),
    healthScore: Math.round(videos.reduce((acc, v) => acc + v.seoScore, 0) / videos.length),
    frequency: `${avgDiff.toFixed(1)} days`,
    topKeyword: videos[0]?.snippet?.tags?.[0] || "General",
    monetizationStatus: subs >= 1000 ? "Eligible" : "Ineligible",
    avgViews: Math.round(videos.reduce((acc, v) => acc + parseInt(v.statistics.viewCount), 0) / videos.length)
  };
}