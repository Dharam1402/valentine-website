import { motion } from "framer-motion";
import Particles from "./Particles";
import CursorHearts from "./CursorHearts";
import ThreeHearts from "./ThreeHearts";

export default function YesScene() {
  const loveMessage = "💕 I Love Youuuu Haritaaa 💕";

  return (
    <div className="love-scene">
      <Particles count={60} />
      <ThreeHearts />
      <CursorHearts />

      <motion.h1
        className="love-title"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
      >
        {loveMessage.split("").map((char, i) => (
          <motion.span
            key={i}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            {char}
          </motion.span>
        ))}
      </motion.h1>
    </div>
  );
}
