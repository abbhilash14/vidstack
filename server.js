import express from 'express';
import cors from 'cors';
import speech from '@google-cloud/speech';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Google Cloud Speech client with v2 API
// For Chirp2, we need to use the regional endpoint
const speechClient = new speech.v2.SpeechClient({
    keyFilename: path.join(__dirname, 'rag-key 4.json'),
    apiEndpoint: 'us-central1-speech.googleapis.com'
});

// Get project ID from credentials
const credentials = JSON.parse(fs.readFileSync(path.join(__dirname, 'rag-key 4.json'), 'utf8'));
const PROJECT_ID = credentials.project_id;

// Helper function to download video
async function downloadVideo(url, outputPath) {
    const writer = fs.createWriteStream(outputPath);
    const response = await axios({
        url,
        method: 'GET',
        responseType: 'stream'
    });

    response.data.pipe(writer);

    return new Promise((resolve, reject) => {
        writer.on('finish', resolve);
        writer.on('error', reject);
    });
}

// Transcription endpoint using Chirp2 (no ffmpeg needed!)
app.post('/api/transcribe', async (req, res) => {
    const { videoUrl } = req.body;

    if (!videoUrl) {
        return res.status(400).json({ error: 'Video URL is required' });
    }

    const tempDir = path.join(__dirname, 'temp');
    const videoPath = path.join(tempDir, 'video.mp4');

    try {
        // Create temp directory if it doesn't exist
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir);
        }

        console.log('Downloading video...');
        await downloadVideo(videoUrl, videoPath);

        const videoStats = fs.statSync(videoPath);
        const videoSizeMB = videoStats.size / (1024 * 1024);

        console.log(`Video size: ${videoSizeMB.toFixed(2)} MB`);

        // Warn if file is too large for direct upload
        if (videoSizeMB > 8) {
            const errorMsg = `Video file is too large (${videoSizeMB.toFixed(2)} MB). Direct upload supports files up to ~8MB. Please use a smaller video file.`;
            console.error(errorMsg);
            fs.unlinkSync(videoPath); // Clean up
            return res.status(413).json({
                error: 'Payload too large',
                message: errorMsg,
                videoSizeMB: videoSizeMB.toFixed(2)
            });
        }

        console.log('Transcribing video with Chirp2... This may take a moment.');

        // V2 API request format
        // Chirp2 is available in us-central1, europe-west4, and asia-southeast1
        const recognizer = `projects/${PROJECT_ID}/locations/us-central1/recognizers/_`;

        const request = {
            recognizer: recognizer,
            config: {
                explicitDecodingConfig: {
                    encoding: 'LINEAR16',
                    sampleRateHertz: 48000,
                    audioChannelCount: 2
                },
                languageCodes: ['en-US'],
                model: 'chirp_2',
                features: {
                    enableAutomaticPunctuation: true,
                    enableWordTimeOffsets: true,
                }
            },
            content: fs.readFileSync(videoPath).toString('base64')
        };

        console.log('Sending request to Speech-to-Text v2 API...');
        const [response] = await speechClient.recognize(request);

        const transcription = response.results
            .map(result => result.alternatives[0])
            .filter(alternative => alternative)
            .map(alternative => ({
                transcript: alternative.transcript,
                confidence: alternative.confidence,
                words: alternative.words ? alternative.words.map(word => ({
                    word: word.word,
                    startTime: word.startOffset ?
                        parseFloat(word.startOffset.seconds || 0) + (word.startOffset.nanos || 0) / 1e9 : 0,
                    endTime: word.endOffset ?
                        parseFloat(word.endOffset.seconds || 0) + (word.endOffset.nanos || 0) / 1e9 : 0,
                })) : []
            }));

        // Clean up temp files
        fs.unlinkSync(videoPath);

        console.log('Transcription complete!');
        res.json({
            success: true,
            transcription,
            fullText: transcription.map(t => t.transcript).join(' ')
        });

    } catch (error) {
        console.error('Error:', error);

        // Clean up temp files on error
        try {
            if (fs.existsSync(videoPath)) fs.unlinkSync(videoPath);
        } catch (cleanupError) {
            console.error('Cleanup error:', cleanupError);
        }

        res.status(500).json({
            error: 'Transcription failed',
            message: error.message,
            details: error.details || error.toString()
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Chirp2 transcription server is running!' });
});

app.listen(PORT, () => {
    console.log(`✅ Transcription server running on http://localhost:${PORT}`);
    console.log(`🎤 Using Google Cloud Speech-to-Text v2 with Chirp2 model`);
    console.log(`🚀 No ffmpeg required - Chirp2 handles video files directly!`);
});
