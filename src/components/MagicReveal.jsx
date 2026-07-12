import { motion } from "framer-motion";

export default function MagicReveal() {
  return (
    <motion.div
      className="magic"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="magic-circle"
        initial={{ scale: 0 }}
        animate={{ scale: 8 }}
        transition={{ duration: 2 }}
      />

      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        ✨
      </motion.h1>
    </motion.div>
  );
}