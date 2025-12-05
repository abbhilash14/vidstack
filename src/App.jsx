import React from 'react'
import VideoPlayer from './components/VideoPlayer'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Interactive Video Demo</h1>
        <p>Watch the video and answer questions to proceed.</p>
      </header>
      <main>
        <VideoPlayer />
      </main>
    </div>
  )
}

export default App
