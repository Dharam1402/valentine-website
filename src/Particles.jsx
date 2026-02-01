import { motion } from "framer-motion";

export default function Particles({ count = 50 }) {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{ y: 600, x: Math.random() * 800 - 400, scale: 0 }}
          animate={{
            y: Math.random() * -600,
            x: Math.random() * 800 - 400,
            scale: 1,
            opacity: Math.random() * 0.5 + 0.5
          }}
          transition={{
            repeat: Infinity,
            duration: 6 + Math.random() * 4,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        >
          💖
        </motion.div>
      ))}
    </>
  );
}
