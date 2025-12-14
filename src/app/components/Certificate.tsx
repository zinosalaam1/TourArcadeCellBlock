import { Award, Download, Printer } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface CertificateProps {
  username: string;
  time: number;
  performance: string;
  onClose: () => void;
}

export default function Certificate({
  username,
  time,
  performance,
  onClose,
}: CertificateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 bg-white rounded-xl shadow-xl max-w-lg mx-auto"
    >
      <div className="text-center space-y-4">
        <Award className="mx-auto h-12 w-12 text-yellow-500" />
        <h2 className="text-2xl font-bold">Certificate of Completion</h2>

        <p>
          Awarded to <strong>{username}</strong>
        </p>

        <p>Time: {time}s</p>
        <p>Performance: {performance}</p>

        <div className="flex justify-center gap-3 pt-4">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
