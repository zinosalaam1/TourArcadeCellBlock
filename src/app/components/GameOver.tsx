import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface GameOverProps {
  onRestart: () => void;
  wrongMoves: number;
  username: string;
}

export default function GameOver({ onRestart, wrongMoves, username }: GameOverProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden flex items-center justify-center">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-zinc-950 to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.2),transparent_70%)]"></div>
      
      {/* Alarm effect */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="absolute inset-0 bg-red-500/10"
      ></motion.div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 150, damping: 12 }}
          className="mb-8"
        >
          <div className="inline-block p-6 bg-red-950/50 border-2 border-red-900 rounded-full">
            <AlertTriangle className="w-16 h-16 text-red-500" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.h1
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl mb-2 text-red-500"
          >
            ALARM TRIGGERED
          </motion.h1>
          {username && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-zinc-400 mb-4"
            >
              Prisoner <span className="text-red-400">{username}</span> has been recaptured
            </motion.div>
          )}
          <div className="text-zinc-400 text-sm tracking-widest mb-8">LOCKDOWN INITIATED</div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-black/40 border border-red-900/50 rounded-lg p-8 mb-8"
        >
          <p className="text-zinc-300 leading-relaxed mb-4">
            Your wrong decision triggered the security system.
          </p>
          <p className="text-zinc-400 text-sm mb-6">
            In Cellblock Zero, there are no second chances.<br />
            Every rule was designed to eliminate those who guess.
          </p>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.9, type: "spring" }}
            className="bg-red-950/30 border border-red-900/50 rounded p-4 inline-block"
          >
            <div className="text-red-400 text-sm">
              Total wrong moves: <span className="text-red-500 text-xl">{wrongMoves}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 mb-8 text-left"
        >
          <div className="text-amber-500 text-sm mb-3">💡 Remember:</div>
          <ul className="text-zinc-400 text-sm space-y-2">
            {[
              'Instructions override intuition',
              'Silence can be the right answer',
              'Look for contradictions in logic',
              'Pay attention to exact wording'
            ].map((tip, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + index * 0.1 }}
              >
                • {tip}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Restart button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.7 }}
        >
          <Button
            onClick={onRestart}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
        </motion.div>
      </div>
    </div>
  );
}