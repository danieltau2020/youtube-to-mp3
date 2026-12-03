# 🎵 YouTube to MP3 Converter (Vite + React)

A modern React application built with Vite that converts YouTube videos to MP3 format.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-6-purple)
![Netlify](https://img.shields.io/badge/Deployed-Netlify-brightgreen)

## ✨ Features

- 🚀 Lightning-fast development with Vite
- 🎯 Clean, modern UI
- ⚡ Fast conversion via RapidAPI
- 📱 Fully responsive design
- 🔒 No data stored — all processing happens server-side
- 🎨 Beautiful gradient design

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A free [RapidAPI](https://rapidapi.com/) account

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/youtube-to-mp3-vite.git
   cd youtube-to-mp3-vite
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Get your RapidAPI key:
   - Go to [RapidAPI](https://rapidapi.com/)
   - Search for "YouTube MP3" (youtube-mp36.p.rapidapi.com)
   - Subscribe to the free plan
   - Copy your API key

4. Create a `.env` file in the root:
   ```env
   VITE_RAPIDAPI_KEY=your_key_here
   ```

5. Run development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deploy to Netlify

### Option 1: Connect GitHub (Recommended)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/youtube-to-mp3-vite.git
   git push -u origin main
   ```

2. Go to [Netlify](https://app.netlify.com/) and sign in
3. Click **"Add new site" → "Import an existing project"**
4. Select your GitHub repository
5. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Under **Site settings → Environment variables**, add:
   - Key: `VITE_RAPIDAPI_KEY`
   - Value: `your_rapidapi_key_here`
7. Click **Deploy site** 🎉

### Option 2: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

> ⚠️ When using Netlify CLI, set environment variables in the Netlify dashboard.

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 🔍 Preview Production Build

```bash
npm run preview
```

## 🔧 Tech Stack

- **Vite 6** — Next-generation frontend tooling
- **React 18** — UI framework
- **RapidAPI** — YouTube conversion backend
- **Netlify** — Hosting & deployment

## 🔑 Environment Variables

Vite uses `VITE_` prefix for environment variables (unlike CRA's `REACT_APP_`).

Access them in your code:
```javascript
const apiKey = import.meta.env.VITE_RAPIDAPI_KEY;
```

## ⚠️ Disclaimer

This project is for **educational purposes only**. Downloading YouTube content may violate YouTube's Terms of Service. Only convert content you own or have permission to download.

## 📄 License

MIT