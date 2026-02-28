const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE = "https://www.googleapis.com/youtube/v3";

export const YTService = {
  async getFullAudit(input) {
    let channelId = "";
    const cleanInput = input.trim();

    // 1. Resolve Channel ID
    if (cleanInput.includes("youtube.com/channel/")) {
      channelId = cleanInput.split("channel/")[1].split("/")[0];
    } else {
      const query = cleanInput.startsWith("@") ? cleanInput.substring(1) : cleanInput;
      const searchRes = await fetch(`${BASE}/search?part=snippet&type=channel&q=${query}&key=${API_KEY}`);
      const searchData = await searchRes.json();
      if (!searchData.items?.length) throw new Error("Channel not found. Check the handle.");
      channelId = searchData.items[0].snippet.channelId;
    }

    // 2. Fetch Deep Channel Stats & Latest 10 Videos
    const [channelRes, videoSearchRes] = await Promise.all([
      fetch(`${BASE}/channels?part=snippet,statistics,brandingSettings&id=${channelId}&key=${API_KEY}`),
      fetch(`${BASE}/search?part=snippet&channelId=${channelId}&maxResults=10&order=date&type=video&key=${API_KEY}`)
    ]);

    const channelData = await channelRes.json();
    const videoSearchData = await videoSearchRes.json();
    
    // 3. Get Specific Video Metrics (Views/Likes/Comments)
    const videoIds = videoSearchData.items.map(v => v.id.videoId).join(",");
    const videoStatsRes = await fetch(`${BASE}/videos?part=snippet,statistics,contentDetails&id=${videoIds}&key=${API_KEY}`);
    const videoStatsData = await videoStatsRes.json();

    return {
      channel: channelData.items[0],
      videos: videoStatsData.items
    };
  }
};