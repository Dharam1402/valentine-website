import { useEffect, useState } from "react";
import Particles from "./Particles";
import { motion } from "framer-motion";

export default function Intro({ onNext }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(onNext, 3000); // Auto-next after 3s
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="intro">
      {/* Floating hearts start immediately */}
      <Particles count={50} />
      <motion.h1
        className="intro-text"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
      >
        Haritaaa… Will You Be My Valentine? 💖
      </motion.h1>
    </div>
  );
}
