import { motion } from "framer-motion";
import { FaGift } from "react-icons/fa";

export default function GiftBox({ onOpen }) {
  return (
    <motion.div
      className="gift-container"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 10,
      }}
    >
      <motion.div
        className="gift-box"
        animate={{
          y: [0, -10, 0],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        onClick={onOpen}
      >
        <FaGift size={90} />
      </motion.div>

      <p>اضغطي على الهدية 🎁</p>
    </motion.div>
  );
}