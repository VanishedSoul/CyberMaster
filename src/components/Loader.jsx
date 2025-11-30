"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader({ onComplete }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Determine how fast the counter moves based on how much "work" needs to be done.
    // We update the counter every 20ms.
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (onComplete) onComplete();
          return 100;
        }
        // Increment by a random amount to make it feel organic
        return Math.min(prev + Math.floor(Math.random() * 5) + 1, 100);
      });
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white"
      initial={{ opacity: 1 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Centered Logo/Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <h1 className="font-serif text-3xl md:text-5xl italic tracking-wider text-[#F7F7F7]">
          Muhammad Shakeel
        </h1>
        <p className="mt-4 font-sans text-xs tracking-[0.2em] text-gray-500 uppercase">
          CyberMaster
        </p>
      </motion.div>

      {/* Percentage Counter at bottom right */}
      <div className="absolute bottom-10 right-10">
        <span className="font-serif text-6xl md:text-8xl text-[#F7F7F7] opacity-20">
          {count}%
        </span>
      </div>
    </motion.div>
  );
}