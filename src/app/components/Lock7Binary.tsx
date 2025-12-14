import { useState, useEffect } from 'react';
import { DoorClosed, CheckCircle, XCircle, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface Lock7BinaryProps {
  onSuccess: () => void;
  onFailed: () => void;
}

export default function Lock7Binary({ onSuccess, onFailed }: Lock7BinaryProps) {
  const [selected, setSelected] = useState<'LEFT' | 'RIGHT' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [distractionCount, setDistractionCount] = useState(0);

  useEffect(() => {
    if (timeLeft > 0 && !submitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !submitted) {
      onFailed();
    }
  }, [timeLeft, submitted, onFailed]);

  // Distraction messages
  useEffect(() => {
    const interval = setInterval(() => {
      setDistractionCount(prev => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    if (!selected) return;
    
    setSubmitted(true);
    const correct = selected === 'RIGHT';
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
          <div className="inline-block px-4 py-2 bg-violet-950/50 border border-violet-900/50 rounded mb-4">
            <span className="text-violet-500 text-xs tracking-widest">🔶 LOCK 6 — NEW</span>
          </div>
          <h2 className="text-3xl mb-2">THE BINARY CHOICE</h2>
          <p className="text-zinc-500 text-sm">(Double-Negative Logic Trap)</p>
        </motion.div>

        {/* Time warning with pulse */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ 
            scale: timeLeft <= 10 ? [1, 1.05, 1] : 1, 
            opacity: 1 
          }}
          transition={{ 
            scale: { repeat: timeLeft <= 10 ? Infinity : 0, duration: 0.5 }
          }}
          className={`text-center mb-6 p-3 rounded-lg border ${
            timeLeft <= 10 
              ? 'bg-red-950/30 border-red-900/50 text-red-400' 
              : 'bg-zinc-900/50 border-zinc-800 text-zinc-400'
          }`}
        >
          <Zap className={`inline w-4 h-4 mr-2 ${timeLeft <= 10 ? 'animate-pulse' : ''}`} />
          <span className="text-xs">DECISION TIME: <span className="text-xl ml-2">{timeLeft}s</span></span>
        </motion.div>

        {/* Distraction alerts */}
        {distractionCount > 0 && !submitted && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="mb-4 p-3 bg-yellow-950/20 border border-yellow-900/50 rounded-lg text-center"
          >
            <div className="text-yellow-500 text-xs">⚠️ SYSTEM ALERT: Guards approaching sector {distractionCount}</div>
          </motion.div>
        )}

        {/* Door choice room */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900/80 border-2 border-zinc-700 rounded-lg p-8 mb-6 shadow-2xl relative overflow-hidden"
        >
          {/* Electric effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-transparent to-violet-500/5 animate-pulse pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="bg-black/60 border border-violet-900/50 rounded-lg p-6 mb-6">
              <p className="text-zinc-300 leading-relaxed mb-4">
                You face <span className="text-violet-400">two identical doors</span>. Above each door is an inscription.
              </p>
              <p className="text-zinc-400 text-sm mb-2">
                Only ONE door leads to freedom. The other triggers an instant lockdown.
              </p>
              <p className="text-red-400 text-xs italic">
                Read carefully. Your life depends on understanding the exact wording.
              </p>
            </div>

            {/* Doors */}
            <div className="grid grid-cols-2 gap-6">
              {/* Left door */}
              <motion.button
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => !submitted && setSelected('LEFT')}
                disabled={submitted}
                whileHover={!submitted ? { scale: 1.02 } : {}}
                className={`bg-black/40 border-2 rounded-lg p-6 text-center transition-all relative overflow-hidden min-h-[200px] flex flex-col justify-between ${
                  selected === 'LEFT'
                    ? 'border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.3)]'
                    : 'border-zinc-700 hover:border-zinc-600'
                } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent"></div>
                
                <div className="relative">
                  <DoorClosed className={`w-12 h-12 mx-auto mb-4 ${selected === 'LEFT' ? 'text-violet-500' : 'text-zinc-500'}`} />
                  <div className="text-zinc-500 text-xs mb-3">LEFT DOOR</div>
                  
                  <div className="bg-zinc-950/60 border border-zinc-700 rounded p-4 mb-3">
                    <p className="text-zinc-200 text-sm leading-relaxed">
                      "This door<br />leads to<br />freedom"
                    </p>
                  </div>
                </div>

                {submitted && selected === 'LEFT' && (
                  <XCircle className="w-6 h-6 text-red-500 mx-auto" />
                )}
              </motion.button>

              {/* Right door */}
              <motion.button
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => !submitted && setSelected('RIGHT')}
                disabled={submitted}
                whileHover={!submitted ? { scale: 1.02 } : {}}
                className={`bg-black/40 border-2 rounded-lg p-6 text-center transition-all relative overflow-hidden min-h-[200px] flex flex-col justify-between ${
                  selected === 'RIGHT'
                    ? 'border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.3)]'
                    : 'border-zinc-700 hover:border-zinc-600'
                } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent"></div>
                
                <div className="relative">
                  <DoorClosed className={`w-12 h-12 mx-auto mb-4 ${selected === 'RIGHT' ? 'text-violet-500' : 'text-zinc-500'}`} />
                  <div className="text-zinc-500 text-xs mb-3">RIGHT DOOR</div>
                  
                  <div className="bg-zinc-950/60 border border-zinc-700 rounded p-4 mb-3">
                    <p className="text-zinc-200 text-sm leading-relaxed">
                      "This door<br />does NOT lead<br />to death"
                    </p>
                  </div>
                </div>

                {submitted && selected === 'RIGHT' && (
                  <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Submit */}
        <div className="text-center space-y-4">
          <Button
            onClick={handleSubmit}
            disabled={!selected || submitted}
            className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? 'Opening door...' : 'Choose Door'}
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
                <span className="text-green-400 text-sm">✓ Correct. "Not death" = freedom. Double negatives reveal truth.</span>
              ) : (
                <span className="text-red-400 text-sm">✗ Wrong. Freedom was a lie. The door leads nowhere.</span>
              )}
            </motion.div>
          )}

          <div className="text-zinc-500 text-xs">
            💡 Hint: In logic, what something is NOT can be more truthful than what it claims to BE.
          </div>
        </div>
      </div>
    </div>
  );
}
