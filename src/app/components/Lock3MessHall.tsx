import { useState, useEffect } from 'react';
import { Utensils, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion } from 'motion/react';

interface Lock3MessHallProps {
  onSuccess: () => void;
  onFailed: () => void;
}

export default function Lock3MessHall({ onSuccess, onFailed }: Lock3MessHallProps) {
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (timeLeft > 0 && !submitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !submitted) {
      onFailed();
    }
  }, [timeLeft, submitted, onFailed]);

  const handleSubmit = () => {
    if (!answer.trim()) return;
    
    setSubmitted(true);
    const correct = answer.trim() === '750';
    setIsCorrect(correct);
    
    if (correct) {
      setTimeout(() => onSuccess(), 1500);
    } else {
      setTimeout(() => onFailed(), 1500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !submitted) {
      handleSubmit();
    }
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
            <span className="text-amber-500 text-xs tracking-widest">🟩 LOCK 3</span>
          </div>
          <h2 className="text-3xl mb-2">THE MESS HALL CODE</h2>
          <p className="text-zinc-500 text-sm">(Pattern with Hidden Offset)</p>
        </motion.div>

        {/* Time warning */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ 
            scale: timeLeft <= 15 ? [1, 1.05, 1] : 1,
            opacity: 1 
          }}
          transition={{ 
            scale: { repeat: timeLeft <= 15 ? Infinity : 0, duration: 0.5 }
          }}
          className={`text-center mb-6 p-3 rounded-lg border ${
            timeLeft <= 15 
              ? 'bg-red-950/30 border-red-900/50 text-red-400' 
              : 'bg-zinc-900/50 border-zinc-800 text-zinc-400'
          }`}
        >
          <Clock className={`inline w-4 h-4 mr-2 ${timeLeft <= 15 ? 'animate-pulse' : ''}`} />
          <span className="text-xs">TIME REMAINING: <span className="text-xl ml-2">{timeLeft}s</span></span>
        </motion.div>

        {/* Note with meal times */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900/80 border-2 border-zinc-700 rounded-lg p-8 mb-6 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <Utensils className="w-5 h-5 text-amber-500" />
            <div className="text-zinc-400 text-sm">A note shows meal times:</div>
          </div>

          <div className="bg-black/40 border border-zinc-800 rounded-lg p-6 space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-between items-center"
            >
              <span className="text-zinc-300">Breakfast</span>
              <span className="text-amber-500 text-xl tracking-wider">6:15</span>
            </motion.div>
            <div className="h-px bg-zinc-800"></div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex justify-between items-center"
            >
              <span className="text-zinc-300">Lunch</span>
              <span className="text-amber-500 text-xl tracking-wider">12:30</span>
            </motion.div>
            <div className="h-px bg-zinc-800"></div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="flex justify-between items-center"
            >
              <span className="text-zinc-300">Dinner</span>
              <span className="text-amber-500 text-xl tracking-wider">6:45</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Keypad */}
        <div className="space-y-4">
          <p className="text-center text-zinc-300">Enter the number that does not belong:</p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-3 max-w-md mx-auto"
          >
            <Input
              type="text"
              value={answer}
              onChange={(e) => !submitted && setAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={submitted}
              placeholder="Enter number..."
              className="bg-zinc-900 border-zinc-700 text-white text-center text-xl"
            />
            <Button
              onClick={handleSubmit}
              disabled={!answer.trim() || submitted}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitted ? 'Processing...' : 'Enter'}
            </Button>
          </motion.div>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`text-center p-4 rounded-lg border ${
                isCorrect 
                  ? 'bg-green-950/30 border-green-900/50' 
                  : 'bg-red-950/30 border-red-900/50'
              }`}
            >
              {isCorrect ? (
                <div className="flex items-center justify-center gap-2 text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  <span>✓ Correct! 750 is the outlier (375 + 405 = 780).</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-red-400">
                  <XCircle className="w-5 h-5" />
                  <span>✗ Wrong answer. Alarm triggered!</span>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}