import { useState } from 'react';
import { Shield, CheckCircle, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface Lock2GuardShiftProps {
  onSuccess: () => void;
  onFailed: () => void;
}

export default function Lock2GuardShift({ onSuccess, onFailed }: Lock2GuardShiftProps) {
  const [selected, setSelected] = useState<'A' | 'B' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    
    setSubmitted(true);
    
    if (selected === 'A') {
      setTimeout(() => onSuccess(), 1500);
    } else {
      setTimeout(() => onFailed(), 1500);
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
            <span className="text-amber-500 text-xs tracking-widest">🟨 LOCK 2</span>
          </div>
          <h2 className="text-3xl mb-2">THE GUARD SHIFT</h2>
          <p className="text-zinc-500 text-sm">(Truth/Lie Logic)</p>
        </motion.div>

        {/* Rules */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-950/20 border border-blue-900/50 rounded-lg p-4 mb-6"
        >
          <div className="text-blue-400 text-sm mb-2">Rules:</div>
          <ul className="text-zinc-300 text-sm space-y-1">
            <li>• One guard always lies</li>
            <li>• One guard always tells the truth</li>
          </ul>
        </motion.div>

        {/* Guards */}
        <div className="space-y-4 mb-8">
          <motion.button
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            onClick={() => !submitted && setSelected('A')}
            disabled={submitted}
            whileHover={!submitted ? { scale: 1.02, x: 5 } : {}}
            className={`w-full bg-zinc-900/80 border-2 rounded-lg p-6 text-left transition-all ${
              selected === 'A' 
                ? 'border-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.2)]' 
                : 'border-zinc-700 hover:border-zinc-600'
            } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-start gap-4">
              <Shield className={`w-6 h-6 mt-1 ${selected === 'A' ? 'text-amber-500' : 'text-zinc-500'}`} />
              <div className="flex-1">
                <div className="text-zinc-400 text-xs mb-2">GUARD A</div>
                <p className="text-zinc-200">"The night guard is lying."</p>
              </div>
              {submitted && selected === 'A' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: "spring" }}
                >
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </motion.div>
              )}
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            onClick={() => !submitted && setSelected('B')}
            disabled={submitted}
            whileHover={!submitted ? { scale: 1.02, x: 5 } : {}}
            className={`w-full bg-zinc-900/80 border-2 rounded-lg p-6 text-left transition-all ${
              selected === 'B' 
                ? 'border-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.2)]' 
                : 'border-zinc-700 hover:border-zinc-600'
            } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-start gap-4">
              <Shield className={`w-6 h-6 mt-1 ${selected === 'B' ? 'text-amber-500' : 'text-zinc-500'}`} />
              <div className="flex-1">
                <div className="text-zinc-400 text-xs mb-2">GUARD B</div>
                <p className="text-zinc-200">"The day guard and I are both lying."</p>
              </div>
              {submitted && selected === 'B' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: "spring" }}
                >
                  <XCircle className="w-6 h-6 text-red-500" />
                </motion.div>
              )}
            </div>
          </motion.button>
        </div>

        {/* Question and submit */}
        <div className="text-center space-y-4">
          <p className="text-zinc-300">Who should you trust?</p>
          
          <Button
            onClick={handleSubmit}
            disabled={!selected || submitted}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? 'Processing...' : 'Submit Answer'}
          </Button>

          {submitted && selected === 'A' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-950/30 border border-green-900/50 rounded p-4 inline-block mt-4"
            >
              <span className="text-green-400 text-sm">✓ Correct. Guard A tells the truth.</span>
            </motion.div>
          )}

          {submitted && selected === 'B' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-950/30 border border-red-900/50 rounded p-4 inline-block mt-4"
            >
              <span className="text-red-400 text-sm">✗ Wrong choice. Alarm triggered!</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}