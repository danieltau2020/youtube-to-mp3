import React, { useState } from 'react';
import { extractVideoId, getMp3DownloadLink } from '../services/youtubeApi';
import './Converter.css';

function Converter() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const videoId = extractVideoId(url);
    if (!videoId) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    setLoading(true);
    try {
      const data = await getMp3DownloadLink(videoId);
      setResult(data);
    } catch (err) {
      console.error('Conversion error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (result && result.link) {
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = result.link;
      link.download = `${result.title}.mp3`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setError('');
  };

  return (
    <div className="converter-card">
      <form onSubmit={handleSubmit} className="converter-form">
        <label htmlFor="youtube-url" className="form-label">
          Paste YouTube URL
        </label>
        <div className="input-group">
          <input
            id="youtube-url"
            type="text"
            className="url-input"
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            autoComplete="off"
          />
          <button
            type="submit"
            className="convert-btn"
            disabled={loading || !url.trim()}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Converting...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
                </svg>
                Convert to MP3
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="error-message">
            <span className="error-icon">❌</span>
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="result-card">
            <div className="result-icon">🎵</div>
            <h3 className="result-title">{result.title}</h3>
            <div className="result-meta">
              <span className="meta-item">⏱️ {result.duration}</span>
              {result.fileSize && result.fileSize !== 'Unknown' && (
                <span className="meta-item">📦 {result.fileSize}</span>
              )}
            </div>
            <button
              type="button"
              className="download-btn"
              onClick={handleDownload}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
              Download MP3
            </button>
            <button type="button" className="reset-btn" onClick={handleReset}>
              Convert Another
            </button>
          </div>
        )}
      </form>

      <div className="features">
        <div className="feature">
          <div className="feature-icon">⚡</div>
          <h4>Fast Conversion</h4>
          <p>Get your MP3 in seconds</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🎧</div>
          <h4>High Quality</h4>
          <p>Crystal clear audio</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🔒</div>
          <h4>Secure</h4>
          <p>No data stored</p>
        </div>
      </div>
    </div>
  );
}

export default Converter;