import { useState, useEffect } from 'react';
import { Scan, CheckCircle, XCircle, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface Lock6MirrorProps {
  onSuccess: () => void;
  onFailed: () => void;
}

export default function Lock6Mirror({ onSuccess, onFailed }: Lock6MirrorProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !submitted) {
      onFailed();
    }
  }, [timeLeft, submitted, onFailed]);

  const reflections = [
    { id: 'A', position: 'TOP LEFT', distortion: 'Slight blur' },
    { id: 'B', position: 'TOP RIGHT', distortion: 'Reversed colors' },
    { id: 'C', position: 'BOTTOM LEFT', distortion: 'Pixelated edges' },
    { id: 'D', position: 'BOTTOM RIGHT', distortion: 'Shadow lag' },
    { id: 'NONE', position: 'NONE', distortion: 'All are fake' }
  ];

  const handleSubmit = () => {
    if (!selected) return;
    
    setSubmitted(true);
    const correct = selected === 'NONE';
    setIsCorrect(correct);
    
    if (correct) {
      setTimeout(() => onSuccess(), 1500);
    } else {
      setTimeout(() => onFailed(), 1500);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full">
        {/* Lock header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-block px-4 py-2 bg-cyan-950/50 border border-cyan-900/50 rounded mb-4">
            <span className="text-cyan-500 text-xs tracking-widest">🔷 LOCK 4 — NEW</span>
          </div>
          <h2 className="text-3xl mb-2">THE MIRROR PARADOX</h2>
          <p className="text-zinc-500 text-sm">(Visual Perception Trap)</p>
        </motion.div>

        {/* Time warning */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-center mb-6 p-3 rounded-lg border ${
            timeLeft <= 10 
              ? 'bg-red-950/30 border-red-900/50 text-red-400' 
              : 'bg-zinc-900/50 border-zinc-800 text-zinc-400'
          }`}
        >
          <div className="text-xs">TIME REMAINING: <span className="text-xl ml-2">{timeLeft}s</span></div>
        </motion.div>

        {/* Mirror room */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900/80 border-2 border-zinc-700 rounded-lg p-8 mb-6 shadow-2xl relative overflow-hidden"
        >
          {/* Scanning effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-cyan-500/5 animate-pulse pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <Scan className="w-5 h-5 text-cyan-500 animate-pulse" />
              <div className="text-cyan-400 text-sm">REFLECTION ANALYSIS CHAMBER</div>
            </div>

            <div className="bg-black/60 border border-cyan-900/50 rounded-lg p-6 mb-6">
              <p className="text-zinc-300 leading-relaxed mb-4">
                You enter a room with <span className="text-cyan-400">four mirrors</span>. Each shows your reflection, but something is wrong with all of them.
              </p>
              <p className="text-zinc-400 text-sm">
                <Eye className="inline w-4 h-4 mr-1" />
                The system asks: "Which reflection shows your REAL self?"
              </p>
            </div>

            {/* Reflections grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {reflections.slice(0, 4).map((reflection, index) => (
                <motion.button
                  key={reflection.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  onClick={() => !submitted && setSelected(reflection.id)}
                  disabled={submitted}
                  className={`bg-black/40 border-2 rounded-lg p-4 text-left transition-all relative overflow-hidden ${
                    selected === reflection.id
                      ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                      : 'border-zinc-700 hover:border-zinc-600'
                  } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {/* Glitch effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-50"></div>
                  
                  <div className="relative">
                    <div className="text-zinc-500 text-xs mb-2">{reflection.id}) {reflection.position}</div>
                    <div className="text-zinc-300 mb-2">Mirror Reflection</div>
                    <div className="text-red-400 text-xs italic">{reflection.distortion}</div>
                  </div>

                  {submitted && selected === reflection.id && (
                    <XCircle className="absolute top-3 right-3 w-5 h-5 text-red-500" />
                  )}
                </motion.button>
              ))}
            </div>

            {/* None option */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              onClick={() => !submitted && setSelected('NONE')}
              disabled={submitted}
              className={`w-full bg-black/40 border-2 rounded-lg p-4 text-center transition-all ${
                selected === 'NONE'
                  ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                  : 'border-zinc-700 hover:border-zinc-600'
              } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-cyan-400">NONE — All reflections are fake</div>
              {submitted && selected === 'NONE' && (
                <CheckCircle className="inline-block w-5 h-5 text-green-500 ml-2" />
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Submit */}
        <div className="text-center space-y-4">
          <Button
            onClick={handleSubmit}
            disabled={!selected || submitted}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? 'Processing...' : 'Submit Answer'}
          </Button>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-4 rounded-lg border inline-block ${
                isCorrect
                  ? 'bg-green-950/30 border-green-900/50'
                  : 'bg-red-950/30 border-red-900/50'
              }`}
            >
              {isCorrect ? (
                <span className="text-green-400 text-sm">✓ Correct. In a prison of lies, no reflection is true.</span>
              ) : (
                <span className="text-red-400 text-sm">✗ Wrong. You trusted what you saw. Alarm triggered!</span>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
