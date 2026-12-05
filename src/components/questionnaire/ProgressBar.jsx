import { motion } from 'framer-motion';

export default function ProgressBar({ current, total, section }) {
  const safeTotal = Math.max(total, 1);
  const percentage = Math.min(100, Math.round(((current + 1) / safeTotal) * 100));

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs font-medium">
        <span className="text-[#3B5BDB] uppercase tracking-wider">{section}</span>
        <span className="text-[#6E747E]">
          Question {current + 1} of {safeTotal} ({percentage}%)
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 w-full overflow-hidden rounded-sm bg-[#E8EAEE]"
      >
        <motion.div
          className="h-full bg-[#3B5BDB]"
          initial={false}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

