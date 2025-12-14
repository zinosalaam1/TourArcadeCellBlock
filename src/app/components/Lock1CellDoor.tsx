import { useState, useEffect } from 'react';
import { Hand, AlertCircle, Radio } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface Lock1CellDoorProps {
  onSuccess: () => void;
  onFailed: () => void;
}

export default function Lock1CellDoor({ onSuccess, onFailed }: Lock1CellDoorProps) {
  const [waitTime, setWaitTime] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [distractions, setDistractions] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWaitTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (waitTime >= 5) {
      setShowHint(true);
    }
    if (waitTime >= 15) {
      // Success - player waited without knocking
      onSuccess();
    }
  }, [waitTime, onSuccess]);

  // Add distractions to tempt player
  useEffect(() => {
    if (waitTime === 3) {
      setDistractions(prev => [...prev, "System recommends pressing the button..."]);
    }
    if (waitTime === 7) {
      setDistractions(prev => [...prev, "Guards are coming. Act now!"]);
    }
    if (waitTime === 11) {
      setDistractions(prev => [...prev, "Time sensitive action required..."]);
    }
  }, [waitTime]);

  const handleKnock = () => {
    onFailed();
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        {/* Lock header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-block px-4 py-2 bg-amber-950/50 border border-amber-900/50 rounded mb-4">
            <span className="text-amber-500 text-xs tracking-widest">🔐 LOCK 1</span>
          </div>
          <h2 className="text-3xl mb-2">THE CELL DOOR</h2>
          <p className="text-zinc-500 text-sm">(Instruction Trap)</p>
        </motion.div>

        {/* Distractions */}
        {distractions.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 p-3 bg-yellow-950/20 border border-yellow-900/50 rounded-lg text-center"
          >
            <Radio className="inline w-4 h-4 mr-2 text-yellow-500 animate-pulse" />
            <span className="text-yellow-500 text-xs">{msg}</span>
          </motion.div>
        ))}

        {/* Sign */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900/80 border-2 border-zinc-700 rounded-lg p-8 mb-6 shadow-2xl"
        >
          <div className="bg-amber-950/30 border border-amber-900/50 rounded p-6 mb-6">
            <p className="text-zinc-200 text-center leading-relaxed mb-4">
              "Knock ONCE if you want to stay.<br />
              Knock TWICE if you want to leave.<br />
              <span className="text-red-400">Do NOT knock unless instructed.</span>"
            </p>
          </div>

          {/* Button */}
          <div className="text-center">
            <div className="text-zinc-500 text-xs mb-3">A button below says:</div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={handleKnock}
                className="bg-zinc-800 hover:bg-zinc-700 border-2 border-zinc-600 text-zinc-100 px-8 py-6 shadow-[0_0_15px_rgba(161,161,170,0.2)]"
              >
                <Hand className="w-5 h-5 mr-2" />
                Press to knock
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Timer and hint */}
        <div className="text-center space-y-4">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-zinc-400 text-sm"
          >
            Time elapsed: <span className="text-amber-500">{waitTime}s</span> / 15s
          </motion.div>
          
          {showHint && waitTime < 15 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-blue-950/30 border border-blue-900/50 rounded p-4 inline-block"
            >
              <AlertCircle className="w-4 h-4 text-blue-400 inline-block mr-2" />
              <span className="text-blue-400 text-xs">Sometimes the right move is no move...</span>
            </motion.div>
          )}

          {waitTime >= 15 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-green-950/30 border border-green-900/50 rounded p-4"
            >
              <span className="text-green-400 text-sm">✓ Lock 1 cleared. You followed instructions.</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}