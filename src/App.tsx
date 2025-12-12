import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from '@contexts/GameContext';
import './App.css';

// Placeholder components (we'll create these in next user stories)
const PlayerSetup = () => <div>Player Setup Form (Coming Soon)</div>;
const Instructions = () => <div>Instructions Screen (Coming Soon)</div>;
const GameCanvas = () => <div>Game Canvas (Coming Soon)</div>;
const GameOver = () => <div>Game Over Screen (Coming Soon)</div>;

function App() {
  return (
    <GameProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<PlayerSetup />} />
            <Route path="/instructions" element={<Instructions />} />
            <Route path="/game" element={<GameCanvas />} />
            <Route path="/complete" element={<GameOver />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </GameProvider>
  );
}

export default App;
