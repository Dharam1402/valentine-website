import { motion } from "framer-motion";

export default function ThreeHearts() {
  const hearts = ["💘", "💝", "💖"];
  return (
    <>
      {hearts.map((heart, i) => (
        <motion.div
          key={i}
          className="big-heart"
          initial={{ y: 600, x: i * 100 - 100, scale: 0 }}
          animate={{
            y: Math.random() * -500,
            rotate: Math.random() * 360,
            scale: 1,
            opacity: 0.8
          }}
          transition={{
            repeat: Infinity,
            duration: 6 + Math.random() * 4,
            delay: i,
            ease: "easeInOut",
          }}
        >
          {heart}
        </motion.div>
      ))}
    </>
  );
}
