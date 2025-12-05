# Video Study - Interactive Video with Transcription

An interactive video player built with React and Vidstack that features:
- Questions that pause the video at specific timestamps
- Automatic video transcription using Google Cloud Chirp2 model
- Transcript display below the video player

## Prerequisites

- Node.js installed
- FFmpeg installed (for audio extraction)
  ```bash
  # macOS
  brew install ffmpeg
  
  # Ubuntu/Debian
  sudo apt-get install ffmpeg
  
  # Windows
  # Download from https://ffmpeg.org/download.html
  ```
- Google Cloud credentials file (`rag-key 4.json`)

## Setup

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

2. Make sure your `rag-key 4.json` is in the project root directory

## Running the Application

You need to run **two servers** - the backend transcription server and the frontend dev server.

### Terminal 1: Start the Backend Server
```bash
node server.js
```

The backend server will run on `http://localhost:3001`

### Terminal 2: Start the Frontend
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## How It Works

1. When the video player loads, it automatically sends the video URL to the backend server
2. The backend server:
   - Downloads the video temporarily
   - Extracts audio using FFmpeg
   - Sends the audio to Google Cloud Speech-to-Text API (Chirp2 model)
   - Returns the transcript with timestamps and confidence scores
3. The transcript is displayed below the video player in a beautiful, styled container
4. The video also has interactive questions that pause playback at specific timestamps

## Technologies Used

- **Frontend:**
  - React
  - Vidstack (video player)
  - Axios (API calls)

- **Backend:**
  - Express.js
  - Google Cloud Speech-to-Text API (Chirp2 model)
  - FFmpeg (audio extraction)

## Troubleshooting

- **"Cannot connect to server"**: Make sure the backend server is running on port 3001
- **"FFmpeg not found"**: Install FFmpeg using the commands in Prerequisites
- **"Transcription failed"**: Check that your `rag-key 4.json` file is valid and has the correct permissions for Google Cloud Speech-to-Text API
