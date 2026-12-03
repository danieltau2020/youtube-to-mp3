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
  
  // Debug: Log the actual response structure
  console.log('API Response:', data);

  // Handle different response structures from various YouTube MP3 APIs
  // Some APIs return: { status: 'success', link: '...', title: '...' }
  // Others return: { status: 'ok', vid: '...', title: '...', link: '...' }
  // Others return: { title: '...', link: '...' } directly
  
  const downloadLink = data.link || data.url || data.download_url || data.dlink;
  const title = data.title || data.name || 'YouTube Video';
  const duration = data.duration || data.length || 'Unknown';
  const fileSize = data.filesize || data.size || data.file_size || 'Unknown';

  if (!downloadLink) {
    // If no link found, check if it's an error
    if (data.status === 'error' || data.error) {
      throw new Error(data.msg || data.message || data.error || 'Failed to get download link');
    }
    throw new Error('No download link found in API response. Please try a different video.');
  }

  return {
    title,
    link: downloadLink,
    duration,
    fileSize,
  };
}