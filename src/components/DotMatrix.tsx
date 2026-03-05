import { motion } from "framer-motion";

interface DotMatrixProps {
  rows?: number;
  cols?: number;
  className?: string;
  animated?: boolean;
}

const DotMatrix = ({ rows = 5, cols = 8, className = "", animated = false }: DotMatrixProps) => {
  return (
    <div className={`grid gap-3 ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {Array.from({ length: rows * cols }).map((_, i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-dot"
          initial={animated ? { opacity: 0, scale: 0 } : {}}
          animate={animated ? { opacity: 1, scale: 1 } : {}}
          transition={animated ? { delay: i * 0.02, duration: 0.3 } : {}}
        />
      ))}
    </div>
  );
};

export default DotMatrix;
