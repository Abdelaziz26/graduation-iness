import { motion } from "framer-motion";
import Stars from "./Stars";
import FireworksEffect from "./Fireworks";
import ConfettiEffect from "./ConfettiEffect";
import Particles from "./Particles";
import Moon from "./Moon";
import Message from "./Message";

export default function Hero() {
  return (
    <div className="hero">
      <Stars />
      <Particles />
      <Moon />

      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>

      <div className="glow"></div>

      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        🎓
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        تهانينا يا إيناس
      </motion.h2>

      <Message />
      <FireworksEffect />
      <ConfettiEffect />
    </div>
  );
}