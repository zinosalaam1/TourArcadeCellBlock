import { useState } from 'react';
import { DoorOpen, CheckCircle, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface Lock5FinalGateProps {
  onSuccess: () => void;
  onFailed: () => void;
  wrongMoves: number;
}

export default function Lock5FinalGate({ onSuccess, onFailed, wrongMoves }: Lock5FinalGateProps) {
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (answer === '') return;
    
    setSubmitted(true);
    const correct = answer.trim() === wrongMoves.toString();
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
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-2 bg-purple-950/50 border border-purple-900/50 rounded mb-4">
            <span className="text-purple-500 text-xs tracking-widest">🟪 LOCK 5</span>
          </div>
          <h2 className="text-3xl mb-2">THE FINAL GATE</h2>
          <p className="text-zinc-500 text-sm">(Meta-Counting Trap)</p>
        </div>

        {/* Final instruction */}
        <div className="bg-zinc-900/80 border-2 border-zinc-700 rounded-lg p-8 mb-6 shadow-2xl relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <DoorOpen className="w-6 h-6 text-purple-500" />
              <div className="text-purple-400 text-sm tracking-wider">FINAL INSTRUCTION</div>
            </div>

            <div className="bg-black/60 border border-purple-900/50 rounded-lg p-8">
              <p className="text-zinc-200 text-center text-xl leading-relaxed">
                "Enter the number of <span className="text-red-400">WRONG decisions</span> you have made."
              </p>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="space-y-4">
          <p className="text-center text-zinc-400 text-sm">Think carefully about your journey...</p>
          
          <div className="flex gap-3 max-w-md mx-auto">
            <Input
              type="number"
              value={answer}
              onChange={(e) => !submitted && setAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={submitted}
              placeholder="0, 1, 2, 3..."
              className="bg-zinc-900 border-zinc-700 text-white text-center text-xl"
            />
            <Button
              onClick={handleSubmit}
              disabled={answer === '' || submitted}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitted ? 'Processing...' : 'Enter'}
            </Button>
          </div>

          {submitted && (
            <div className={`text-center p-4 rounded-lg border ${
              isCorrect 
                ? 'bg-green-950/30 border-green-900/50' 
                : 'bg-red-950/30 border-red-900/50'
            }`}>
              {isCorrect ? (
                <div className="flex items-center justify-center gap-2 text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  <span>✓ Correct! You made {wrongMoves} wrong decision{wrongMoves !== 1 ? 's' : ''}. Freedom awaits...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-red-400">
                  <XCircle className="w-5 h-5" />
                  <span>✗ Wrong answer. You've been counting incorrectly!</span>
                </div>
              )}
            </div>
          )}

          <div className="text-center text-zinc-500 text-xs mt-6">
            Hint: Meta-logic means the answer relates to YOUR performance in THIS game.
          </div>
        </div>
      </div>
    </div>
  );
}
