/**
 * YouTube to MP3 API Service
 *
 * Uses RapidAPI's YouTube MP3 download service.
 * Get your free API key at: https://rapidapi.com/
 * Search for "YouTube MP3" on RapidAPI and subscribe to a free plan.
 */

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = 'youtube-mp36.p.rapidapi.com';

/**
 * Extract video ID from various YouTube URL formats
 */
export function extractVideoId(url) {
  if (!url) return null;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/, // Just the ID
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

/**
 * Get MP3 download link for a YouTube video
 */
export async function getMp3DownloadLink(videoId) {
  if (!RAPIDAPI_KEY) {
    throw new Error(
      'API key not configured. Please set VITE_RAPIDAPI_KEY in your .env file.'
    );
  }

  const url = `https://${RAPIDAPI_HOST}/dl?id=${encodeURIComponent(videoId)}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': RAPIDAPI_HOST,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const data = await response.json();

  if (data.status !== 'success' || !data.link) {
    throw new Error(data.msg || 'Failed to get download link');
  }

  return {
    title: data.title || 'YouTube Video',
    link: data.link,
    duration: data.duration || 'Unknown',
  };
}