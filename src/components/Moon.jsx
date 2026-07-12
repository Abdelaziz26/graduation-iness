import { motion } from "framer-motion";

export default function Moon() {
  return (
    <motion.div
      className="moon"
      animate={{
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
    />
  );
}