"use client";

import { motion } from "framer-motion";

export default function PointerArrow() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.5
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      className="bg-gradient-to-br from-cyan-900 to-violet-900 rounded-2xl p-4 border border-yellow-400 min-h-[220px] flex flex-col justify-center"
    >
      <h2 className="text-yellow-300 text-lg font-bold mb-3 text-center">
        Memory Relation
      </h2>

      <p className="text-sm text-cyan-100 text-center">
        Stack stores variables and references.
      </p>

      <p className="text-sm text-cyan-100 text-center mt-2">
        Heap stores actual objects and values.
      </p>

      <p className="text-yellow-400 text-center text-3xl mt-4">
        ↓
      </p>

      <p className="text-sm text-center text-pink-300">
        Reference points to object
      </p>
    </motion.div>
  );
}