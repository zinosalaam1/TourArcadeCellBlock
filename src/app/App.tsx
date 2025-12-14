import { useState, useEffect } from 'react';
import IntroScreen from './components/IntroScreen';
import Lock1CellDoor from './components/Lock1CellDoor';
import Lock2GuardShift from './components/Lock2GuardShift';
import Lock3MessHall from './components/Lock3MessHall';
import Lock4Surveillance from './components/Lock4Surveillance';
import Lock5FinalGate from './components/Lock5FinalGate';
import Lock6Mirror from './components/Lock6Mirror';
import Lock7Binary from './components/Lock7Binary';
import GameOver from './components/GameOver';
import Victory from './components/Victory';

export default function App() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'failed' | 'escaped'>('intro');
  const [currentLock, setCurrentLock] = useState(0);
  const [wrongMoves, setWrongMoves] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [username, setUsername] = useState('');

  // Timer
  useEffect(() => {
    if (gameState === 'playing' && startTime) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState, startTime]);

  const startGame = () => {
    setGameState('playing');
    setCurrentLock(1);
    setWrongMoves(0);
    setStartTime(Date.now());
    setElapsedTime(0);
  };

  const handleLockSuccess = () => {
    if (currentLock < 7) {
      setCurrentLock(currentLock + 1);
    } else {
      setGameState('escaped');
    }
  };

  const handleLockFailed = () => {
    setWrongMoves(wrongMoves + 1);
    setGameState('failed');
  };

  const resetGame = () => {
    setGameState('intro');
    setCurrentLock(0);
    setWrongMoves(0);
    setStartTime(null);
    setElapsedTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (gameState === 'intro') {
    return <IntroScreen onStart={startGame} username={username} setUsername={setUsername} />;
  }

  if (gameState === 'failed') {
    return <GameOver onRestart={resetGame} wrongMoves={wrongMoves} username={username} />;
  }

  if (gameState === 'escaped') {
    return <Victory onRestart={resetGame} time={elapsedTime} username={username} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black opacity-90"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(239,68,68,0.1),transparent_50%)]"></div>
      
      {/* Status bar */}
      <div className="relative z-10 border-b border-red-900/30 bg-black/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="text-red-500 text-xs tracking-widest">CELLBLOCK ZERO</div>
            <div className="text-zinc-500 text-xs">|</div>
            <div className="text-zinc-400 text-xs">LOCK {currentLock}/7</div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-zinc-400 text-xs">
              WRONG MOVES: <span className="text-red-500">{wrongMoves}</span>
            </div>
            <div className="text-zinc-400 text-xs">
              TIME: <span className="text-amber-500">{formatTime(elapsedTime)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lock components */}
      <div className="relative z-10">
        {currentLock === 1 && <Lock1CellDoor onSuccess={handleLockSuccess} onFailed={handleLockFailed} />}
        {currentLock === 2 && <Lock2GuardShift onSuccess={handleLockSuccess} onFailed={handleLockFailed} />}
        {currentLock === 3 && <Lock3MessHall onSuccess={handleLockSuccess} onFailed={handleLockFailed} />}
        {currentLock === 4 && <Lock6Mirror onSuccess={handleLockSuccess} onFailed={handleLockFailed} />}
        {currentLock === 5 && <Lock4Surveillance onSuccess={handleLockSuccess} onFailed={handleLockFailed} />}
        {currentLock === 6 && <Lock7Binary onSuccess={handleLockSuccess} onFailed={handleLockFailed} />}
        {currentLock === 7 && <Lock5FinalGate onSuccess={handleLockSuccess} onFailed={handleLockFailed} wrongMoves={wrongMoves} />}
      </div>
    </div>
  );
}