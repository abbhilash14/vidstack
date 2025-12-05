import React, { useState } from 'react';
import './QuestionOverlay.css';

const QuestionOverlay = ({ question, onAnswer }) => {
    const [textAnswer, setTextAnswer] = useState('');
    const [feedback, setFeedback] = useState('');

    if (!question) return null;

    // Handle fill-in-the-blank submission
    const handleTextSubmit = () => {
        const userAnswer = textAnswer.trim();
        const correctAnswer = question.correctAnswer;
        const caseSensitive = question.caseSensitive || false;

        let isCorrect;
        if (caseSensitive) {
            isCorrect = userAnswer === correctAnswer;
        } else {
            isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
        }

        if (isCorrect) {
            // Call onAnswer with a correct response object
            onAnswer({ correct: true });
            setTextAnswer('');
            setFeedback('');
        } else {
            setFeedback('Incorrect answer, try again!');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleTextSubmit();
        }
    };

    return (
        <div className="question-overlay">
            <div className="question-content">
                {/* Image support */}
                {question.image && (
                    <div className="question-media-container">
                        <img
                            src={question.image}
                            alt="Question visual"
                            className="question-media"
                        />
                    </div>
                )}

                {/* Video support */}
                {question.video && (
                    <div className="question-media-container">
                        <video
                            src={question.video}
                            className="question-media"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    </div>
                )}

                {/* GIF support */}
                {question.gif && (
                    <div className="question-media-container">
                        <img
                            src={question.gif}
                            alt="Question animation"
                            className="question-media"
                        />
                    </div>
                )}

                {/* Audio support */}
                {question.audio && (
                    <div className="question-audio-container">
                        <div className="audio-label">🎵 Listen to the audio clip</div>
                        <audio
                            src={question.audio}
                            controls
                            className="question-audio"
                        />
                    </div>
                )}

                <h2>{question.question}</h2>

                {/* Fill-in-the-blank type */}
                {question.type === 'fill-in-blank' ? (
                    <div className="fill-in-blank-container">
                        <input
                            type="text"
                            value={textAnswer}
                            onChange={(e) => setTextAnswer(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Type your answer here..."
                            className="fill-in-blank-input"
                            autoFocus
                        />
                        <button
                            onClick={handleTextSubmit}
                            className="submit-button"
                        >
                            Submit Answer
                        </button>
                        {feedback && (
                            <div className="feedback-message error">{feedback}</div>
                        )}
                    </div>
                ) : (
                    /* Multiple-choice type (default) */
                    <div className="options">
                        {question.options && question.options.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => onAnswer(option)}
                                className="option-button"
                            >
                                {option.text}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuestionOverlay;
