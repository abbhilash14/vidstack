import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import speech from '@google-cloud/speech';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize clients
const speechClient = new speech.v2.SpeechClient({
    keyFilename: path.join(__dirname, 'rag-key 4.json'),
    apiEndpoint: 'us-central1-speech.googleapis.com'
});

const credentials = JSON.parse(fs.readFileSync(path.join(__dirname, 'rag-key 4.json'), 'utf8'));
const PROJECT_ID = credentials.project_id;

// Test the transcription with the local video file
async function testTranscription() {
    const videoPath = path.join(__dirname, 'temp', 'How to Talk About Hometown - 2 Minute English Mini Podcast (1).mp4');
    console.log('Testing transcription with:', videoPath);

    const videoStats = fs.statSync(videoPath);
    const videoSizeMB = videoStats.size / (1024 * 1024);
    console.log(`Video size: ${videoSizeMB.toFixed(2)} MB\n`);

    try {
        // V2 API request format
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
        console.log('This may take a moment...\n');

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

        console.log('✅ Transcription successful!\n');
        console.log('Full transcript:', transcription.map(t => t.transcript).join(' '));
        console.log('\n---\n');
        console.log('Detailed results:');
        transcription.forEach((segment, idx) => {
            console.log(`\nSegment ${idx + 1}:`);
            console.log(`  Transcript: ${segment.transcript}`);
            console.log(`  Confidence: ${segment.confidence}`);
            if (segment.words && segment.words.length > 0) {
                console.log(`  Words: ${segment.words.length}`);
                console.log(`  First few words:`, segment.words.slice(0, 5).map(w => w.word).join(' '));
            }
        });

    } catch (error) {
        console.error('❌ Transcription failed:');
        console.error('Error:', error.message);
        console.error('Details:', error.details || error.toString());
    }
}

testTranscription();
