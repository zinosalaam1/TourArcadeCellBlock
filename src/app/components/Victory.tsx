import { Trophy, CheckCircle, Clock, RotateCcw, Award } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { motion } from 'motion/react';
import Certificate from './Certificate';

interface VictoryProps {
  onRestart: () => void;
  time: number;
  username: string;
}

export default function Victory({ onRestart, time, username }: VictoryProps) {
  const [showCertificate, setShowCertificate] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPerformanceRating = (seconds: number) => {
    if (seconds < 90) return { rating: 'LEGENDARY', color: 'text-amber-500' };
    if (seconds < 150) return { rating: 'EXPERT', color: 'text-purple-500' };
    if (seconds < 210) return { rating: 'SKILLED', color: 'text-blue-500' };
    if (seconds < 330) return { rating: 'COMPETENT', color: 'text-green-500' };
    return { rating: 'ESCAPED', color: 'text-zinc-400' };
  };

  const performance = getPerformanceRating(time);

  return (
    <>
      <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden flex items-center justify-center">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-zinc-950 to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.15),transparent_70%)]"></div>
        
        {/* Success glow */}
        <motion.div 
          animate={{ 
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-green-500/5"
        ></motion.div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center">
          {/* Trophy icon */}
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2
            }}
            className="mb-8"
          >
            <div className="inline-block p-6 bg-green-950/50 border-2 border-green-900 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.3)]">
              <Trophy className="w-16 h-16 text-green-500" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-5xl mb-2 text-green-500">ESCAPE SUCCESSFUL</h1>
            {username && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="text-zinc-300 text-xl mb-4"
              >
                Congratulations, <span className="text-green-400">{username}</span>
              </motion.div>
            )}
            <div className="text-zinc-400 text-sm tracking-widest mb-8">CELLBLOCK ZERO CLEARED</div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-black/40 border border-green-900/50 rounded-lg p-8 mb-8"
          >
            <p className="text-zinc-300 leading-relaxed mb-6">
              You navigated through all <span className="text-green-400">7 locks</span> without triggering the alarm.<br />
              You understood that freedom is hidden inside contradiction.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.0 }}
                className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4"
              >
                <Clock className="w-5 h-5 text-amber-500 mx-auto mb-2" />
                <div className="text-zinc-400 text-xs mb-1">Escape Time</div>
                <div className="text-amber-500 text-2xl">{formatTime(time)}</div>
              </motion.div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4"
              >
                <CheckCircle className="w-5 h-5 text-green-500 mx-auto mb-2" />
                <div className="text-zinc-400 text-xs mb-1">Wrong Moves</div>
                <div className="text-green-500 text-2xl">0</div>
              </motion.div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="bg-green-950/30 border border-green-900/50 rounded p-4"
            >
              <div className="text-zinc-400 text-xs mb-1">Performance Rating</div>
              <div className={`text-2xl ${performance.color}`}>
                {performance.rating}
              </div>
            </motion.div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 mb-8"
          >
            <div className="text-green-500 text-sm mb-4">🏆 Achievements Unlocked</div>
            <div className="space-y-2 text-sm">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6 }}
                className="flex items-center justify-center gap-2 text-zinc-300"
              >
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Perfect Escape - No wrong moves</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.7 }}
                className="flex items-center justify-center gap-2 text-zinc-300"
              >
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Logic Master - All 7 locks cleared</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8 }}
                className="flex items-center justify-center gap-2 text-zinc-300"
              >
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Patient Mind - Resisted all traps</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0 }}
            className="text-zinc-500 text-sm italic mb-8"
          >
            "In a system designed to prevent thinking,<br />
            the only way out is to think differently."
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
            className="flex gap-4 justify-center"
          >
            <Button
              onClick={() => setShowCertificate(true)}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg shadow-[0_0_20px_rgba(251,191,36,0.3)]"
            >
              <Award className="w-5 h-5 mr-2" />
              Get Certificate
            </Button>
            <Button
              onClick={onRestart}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Play Again
            </Button>
          </motion.div>
        </div>
      </div>

      {showCertificate && (
        <Certificate
          username={username}
          time={time}
          performance={performance.rating}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </>
  );
}