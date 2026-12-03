
export const fetchViewsCount = async (videoId) => {
  const videoResult = await fetch(
    `${process.env.REACT_APP_URL_YOUTUBE_VIDEOS}?part=snippet,statistics&id=${videoId}&key=${process.env.REACT_APP_API_KEY}`
  );
  const data = await videoResult.json();

  if (!data || typeof data !== "object") {
    throw new Error("YouTube API returned an invalid response.");
  }

  if (!videoResult.ok || data.error) {
    throw new Error(
      (data.error && data.error.message) ||
        `YouTube API request failed (${videoResult.status})`
    );
  }

  if (!Array.isArray(data.items)) {
    throw new Error("YouTube API response did not include a video list.");
  }

  const video = data.items[0];
  if (!video || !video.statistics || video.statistics.viewCount == null) {
    return null;
  }

  return video.statistics.viewCount;
}