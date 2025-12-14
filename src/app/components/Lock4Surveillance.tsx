import { useState } from 'react';
import { Camera, CheckCircle, XCircle } from 'lucide-react';
import { Button } from './ui/button';

interface Lock4SurveillanceProps {
  onSuccess: () => void;
  onFailed: () => void;
}

export default function Lock4Surveillance({ onSuccess, onFailed }: Lock4SurveillanceProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const cameras = [
    { id: 'A', label: 'East Corridor' },
    { id: 'B', label: 'West Corridor' },
    { id: 'C', label: 'North Yard' },
    { id: 'D', label: 'South Yard' }
  ];

  const handleSubmit = () => {
    if (!selected) return;
    
    setSubmitted(true);
    const correct = selected === 'D';
    setIsCorrect(correct);
    
    if (correct) {
      setTimeout(() => onSuccess(), 1500);
    } else {
      setTimeout(() => onFailed(), 1500);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        {/* Lock header */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-2 bg-amber-950/50 border border-amber-900/50 rounded mb-4">
            <span className="text-amber-500 text-xs tracking-widest">🟦 LOCK 4</span>
          </div>
          <h2 className="text-3xl mb-2">THE SURVEILLANCE ROOM</h2>
          <p className="text-zinc-500 text-sm">(Perspective Trap)</p>
        </div>

        {/* Monitor message */}
        <div className="bg-zinc-900/80 border-2 border-zinc-700 rounded-lg p-8 mb-6 shadow-2xl">
          <div className="bg-black border-2 border-green-900/50 rounded p-6 mb-6 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
            <div className="text-green-500 text-xs mb-2 tracking-wider">MONITOR OUTPUT:</div>
            <p className="text-green-400 leading-relaxed">
              "The exit is NOT visible from the direction you are facing."
            </p>
          </div>

          <div className="text-zinc-400 text-sm mb-4">Four cameras are labeled:</div>

          {/* Camera options */}
          <div className="grid grid-cols-2 gap-3">
            {cameras.map((camera) => (
              <button
                key={camera.id}
                onClick={() => !submitted && setSelected(camera.id)}
                disabled={submitted}
                className={`bg-black/40 border-2 rounded-lg p-4 text-left transition-all ${
                  selected === camera.id
                    ? 'border-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.2)]'
                    : 'border-zinc-700 hover:border-zinc-600'
                } ${submitted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center gap-3">
                  <Camera className={`w-5 h-5 ${selected === camera.id ? 'text-amber-500' : 'text-zinc-500'}`} />
                  <div>
                    <div className="text-zinc-500 text-xs">{camera.id})</div>
                    <div className="text-zinc-200">{camera.label}</div>
                  </div>
                  {submitted && selected === camera.id && (
                    isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                    )
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="text-center space-y-4">
          <p className="text-zinc-300">Where is the exit?</p>
          
          <Button
            onClick={handleSubmit}
            disabled={!selected || submitted}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? 'Processing...' : 'Submit Answer'}
          </Button>

          {submitted && (
            <div className={`p-4 rounded-lg border inline-block ${
              isCorrect
                ? 'bg-green-950/30 border-green-900/50'
                : 'bg-red-950/30 border-red-900/50'
            }`}>
              {isCorrect ? (
                <span className="text-green-400 text-sm">✓ Correct. South Yard is the exit.</span>
              ) : (
                <span className="text-red-400 text-sm">✗ Wrong choice. Alarm triggered!</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
