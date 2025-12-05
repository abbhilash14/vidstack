import React, { useRef, useState, useEffect } from 'react';
import { MediaPlayer, MediaProvider } from '@vidstack/react';
import axios from 'axios';
import { questions } from '../data/questions';
import QuestionOverlay from './QuestionOverlay';
import TranscriptDisplay from './TranscriptDisplay';
import './VideoPlayer.css';

const VideoPlayer = () => {
  const player = useRef(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState(new Set());
  const [pendingQuestions, setPendingQuestions] = useState([]);
  const [transcript, setTranscript] = useState(null);
  const [transcriptLoading, setTranscriptLoading] = useState(false);
  const [transcriptError, setTranscriptError] = useState(null);

  const videoUrl = "https://files.vidstack.io/sprite-fight/720p.mp4";

  // Fetch transcript on mount
  useEffect(() => {
    const fetchTranscript = async () => {
      setTranscriptLoading(true);
      try {
        const response = await axios.post('http://localhost:3001/api/transcribe', {
          videoUrl: videoUrl
        });
        setTranscript(response.data);
        setTranscriptLoading(false);
      } catch (error) {
        console.error('Transcription error:', error);
        setTranscriptError(error.response?.data?.message || 'Failed to transcribe video. Make sure the server is running.');
        setTranscriptLoading(false);
      }
    };

    fetchTranscript();
  }, []);

  // Check for questions on time update
  const onTimeUpdate = (detail) => {
    const currentTime = detail.currentTime;

    // Find a question that matches the current time (within 0.5s window)
    // and hasn't been answered yet
    const matchingQuestion = questions.find(q =>
      Math.abs(currentTime - q.timestamp) < 0.5 &&
      !answeredQuestions.has(q.id)
    );

    if (matchingQuestion) {
      if (player.current) {
        player.current.pause();
      }
      setCurrentQuestion(matchingQuestion);
    }
  };

  // Handle seeking - show questions that should have appeared before the seek position
  const onSeeked = (detail) => {
    const currentTime = detail.currentTime;

    // Find all unanswered questions that have timestamps before or at the current time
    const missedQuestions = questions.filter(q =>
      q.timestamp <= currentTime &&
      !answeredQuestions.has(q.id)
    ).sort((a, b) => a.timestamp - b.timestamp); // Sort by timestamp

    if (missedQuestions.length > 0) {
      // Pause the video
      if (player.current) {
        player.current.pause();
      }
      // Store pending questions and show the first one
      setPendingQuestions(missedQuestions.slice(1));
      setCurrentQuestion(missedQuestions[0]);
    }
  };

  const handleAnswer = (option) => {
    if (option.correct) {
      // Add to answered set
      setAnsweredQuestions(prev => new Set(prev).add(currentQuestion.id));

      // Check if there are pending questions (from seeking)
      if (pendingQuestions.length > 0) {
        // Show the next pending question
        setCurrentQuestion(pendingQuestions[0]);
        setPendingQuestions(pendingQuestions.slice(1));
      } else {
        // Close overlay
        setCurrentQuestion(null);
        // Resume video
        if (player.current) {
          player.current.play();
        }
      }
    } else {
      alert("Incorrect answer, try again!");
    }
  };

  return (
    <div className="video-player-container">
      <MediaPlayer
        ref={player}
        title="Interactive Video"
        src={videoUrl}
        onTimeUpdate={onTimeUpdate}
        onSeeked={onSeeked}
        aspectRatio="16/9"
        controls
      >
        <MediaProvider />

        {currentQuestion && (
          <QuestionOverlay
            question={currentQuestion}
            onAnswer={handleAnswer}
          />
        )}
      </MediaPlayer>

      <TranscriptDisplay
        transcript={transcript}
        loading={transcriptLoading}
        error={transcriptError}
      />
    </div>
  );
};

export default VideoPlayer;
