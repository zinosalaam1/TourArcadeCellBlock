import { Lock, AlertTriangle, Brain, Timer } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion } from 'motion/react';

interface IntroScreenProps {
  onStart: () => void;
  username: string;
  setUsername: (name: string) => void;
}

export default function IntroScreen({ onStart, username, setUsername }: IntroScreenProps) {
  const handleStart = () => {
    if (username.trim()) {
      onStart();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && username.trim()) {
      onStart();
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden flex items-center justify-center">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black"></div>
      <motion.div 
        animate={{ 
          opacity: [0.15, 0.2, 0.15],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.15),transparent_70%)]"
      ></motion.div>
      
      {/* Scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px] pointer-events-none animate-pulse"></div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="inline-block mb-4 px-4 py-2 bg-red-950/50 border border-red-900/50 rounded"
          >
            <Lock className="inline-block w-6 h-6 text-red-500 mr-2" />
            <span className="text-red-500 text-xs tracking-[0.3em]">ESCAPE ROOM</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl mb-4 tracking-tight"
          >
            <span className="text-red-500">CELLBLOCK</span> ZERO
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-zinc-400 text-sm tracking-wide"
          >
            Prison Break • Psychological Control • Logic Under Pressure
          </motion.p>
        </motion.div>

        {/* Story */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-black/40 border border-zinc-800 rounded-lg p-6 mb-8 backdrop-blur-sm"
        >
          <p className="text-zinc-300 leading-relaxed mb-4">
            You wake up in <span className="text-red-400">Cellblock Zero</span>, a high-security prison built to prevent thinking itself.
          </p>
          <p className="text-zinc-300 leading-relaxed mb-4">
            Every move is monitored.<br />
            Every rule is bait.<br />
            Freedom is hidden inside contradiction.
          </p>
          <p className="text-zinc-100">
            There are <span className="text-amber-500">7 LOCKS</span> between you and escape.
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          {[
            { icon: Brain, color: 'text-amber-500', text: 'Counter-intuitive mechanics', delay: 1.2 },
            { icon: AlertTriangle, color: 'text-red-500', text: 'One wrong move = alarm', delay: 1.3 },
            { icon: Timer, color: 'text-blue-500', text: 'Time pressure on some locks', delay: 1.4 },
            { icon: Lock, color: 'text-purple-500', text: 'Meta-logic traps', delay: 1.5 }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: feature.delay }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors"
            >
              <feature.icon className={`w-5 h-5 ${feature.color} mb-2`} />
              <div className="text-xs text-zinc-400">{feature.text}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Rules */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.6 }}
          className="bg-red-950/20 border border-red-900/50 rounded-lg p-6 mb-8"
        >
          <h2 className="text-red-400 text-sm tracking-wider mb-3">⚖️ HOSTING RULES</h2>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li>• Silence is a valid move</li>
            <li>• Instructions override intuition</li>
            <li>• Guessing is punished</li>
            <li>• No edits after submission</li>
          </ul>
        </motion.div>

        {/* Username input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 mb-6"
        >
          <label className="block text-zinc-400 text-sm mb-3 text-center">
            PRISONER IDENTIFICATION
          </label>
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your name..."
            className="bg-black/40 border-zinc-700 text-white text-center text-lg tracking-wider placeholder:text-zinc-600"
            maxLength={20}
          />
        </motion.div>

        {/* Start button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.0 }}
          className="text-center"
        >
          <Button 
            onClick={handleStart}
            disabled={!username.trim()}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg tracking-wider border border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-[0_0_30px_rgba(239,68,68,0.5)]"
          >
            BEGIN ESCAPE
          </Button>
          <p className="text-zinc-500 text-xs mt-4">
            Difficulty: <span className="text-red-500">EXTREME</span> • Locks: <span className="text-amber-500">7</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}