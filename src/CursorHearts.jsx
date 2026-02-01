import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorHearts() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <motion.div
      className="cursor-heart"
      style={{ position: "fixed", top: 0, left: 0 }}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
    >
      💘
    </motion.div>
  );
}
