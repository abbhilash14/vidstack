export const questions = [
  {
    id: 1,
    timestamp: 5, // Show at 5 seconds
    question: "What is the capital of France?",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop", // Paris/Eiffel Tower
    options: [
      { id: 'a', text: "London", correct: false },
      { id: 'b', text: "Paris", correct: true },
      { id: 'c', text: "Berlin", correct: false },
      { id: 'd', text: "Madrid", correct: false },
    ],
  },
  {
    id: 2,
    timestamp: 15, // Show at 15 seconds
    question: "Which planet is known as the Red Planet?",
    image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&h=400&fit=crop", // Mars
    options: [
      { id: 'a', text: "Venus", correct: false },
      { id: 'b', text: "Mars", correct: true },
      { id: 'c', text: "Jupiter", correct: false },
    ],
  },
  {
    id: 3,
    timestamp: 25, // Show at 25 seconds
    question: "What natural phenomenon is shown in this video?",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", // Sample video
    options: [
      { id: 'a', text: "Tornado", correct: false },
      { id: 'b', text: "Aurora Borealis", correct: false },
      { id: 'c', text: "Ocean Waves", correct: true },
      { id: 'd', text: "Volcano", correct: false },
    ],
  },
  {
    id: 4,
    timestamp: 35, // Show at 35 seconds
    question: "In which sport would you perform this action?",
    gif: "https://media.giphy.com/media/l0HlPwMAzh13pcZ20/giphy.gif", // Basketball dunk GIF
    options: [
      { id: 'a', text: "Soccer", correct: false },
      { id: 'b', text: "Basketball", correct: true },
      { id: 'c', text: "Tennis", correct: false },
      { id: 'd', text: "Volleyball", correct: false },
    ],
  },
  {
    id: 5,
    timestamp: 45, // Show at 45 seconds
    question: "What instrument is playing in this audio clip?",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Sample audio
    options: [
      { id: 'a', text: "Piano", correct: true },
      { id: 'b', text: "Guitar", correct: false },
      { id: 'c', text: "Violin", correct: false },
      { id: 'd', text: "Drums", correct: false },
    ],
  },
  {
    id: 6,
    timestamp: 55, // Show at 55 seconds
    question: "The capital of France is ____",
    type: "fill-in-blank",
    correctAnswer: "Paris",
    caseSensitive: false,
  },
  {
    id: 7,
    timestamp: 65, // Show at 65 seconds
    question: "What is 5 + 7?",
    type: "fill-in-blank",
    correctAnswer: "12",
    caseSensitive: false,
  },
];
