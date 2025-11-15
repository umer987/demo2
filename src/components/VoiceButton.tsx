import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';
import { cn } from '../utils/cn';

interface VoiceButtonProps {
  isListening?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function VoiceButton({
  isListening = false,
  onClick,
  size = 'md',
  className,
}: VoiceButtonProps) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-9 h-9',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-4 focus:ring-green-600 focus:ring-opacity-30',
        sizes[size],
        className
      )}
    >
      <motion.div
        animate={isListening ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={{ repeat: isListening ? Infinity : 0, duration: 1.5 }}
        className="flex items-center justify-center"
      >
        <Mic className={iconSizes[size]} />
      </motion.div>
    </motion.button>
  );
}
