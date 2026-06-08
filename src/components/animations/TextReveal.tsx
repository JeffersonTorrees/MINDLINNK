'use client';

import { motion } from 'framer-motion';

type TextRevealProps = {
  text: string;
  className?: string;
};

const wordVariants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
};

export default function TextReveal({ text, className }: TextRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
    >
      {text.split(' ').map((word, index) => (
        <motion.span key={`${word}-${index}`} className="inline-block mr-2 overflow-hidden leading-none" variants={wordVariants}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
