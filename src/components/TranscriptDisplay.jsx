import React from 'react';
import './TranscriptDisplay.css';

const TranscriptDisplay = ({ transcript, loading, error }) => {
    if (loading) {
        return (
            <div className="transcript-container">
                <div className="transcript-header">
                    <h3>Video Transcript</h3>
                </div>
                <div className="transcript-loading">
                    <div className="spinner"></div>
                    <p>Transcribing video with Chirp2... This may take a moment.</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="transcript-container">
                <div className="transcript-header">
                    <h3>Video Transcript</h3>
                </div>
                <div className="transcript-error">
                    <p>⚠️ {error}</p>
                </div>
            </div>
        );
    }

    if (!transcript) {
        return null;
    }

    return (
        <div className="transcript-container">
            <div className="transcript-header">
                <h3>Video Transcript</h3>
                <span className="transcript-badge">Powered by Chirp2</span>
            </div>
            <div className="transcript-content">
                {transcript.transcription && transcript.transcription.map((segment, index) => (
                    <div key={index} className="transcript-segment">
                        <p className="transcript-text">{segment.transcript}</p>
                        {segment.confidence && (
                            <span className="confidence-badge">
                                {(segment.confidence * 100).toFixed(0)}% confidence
                            </span>
                        )}
                    </div>
                ))}

                {transcript.fullText && (
                    <div className="transcript-full">
                        <h4>Full Transcript</h4>
                        <p>{transcript.fullText}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TranscriptDisplay;
