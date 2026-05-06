"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
  content: string[];
};

export default function MemoryPanel({
  title,
  content,
}: Props) {
  return (
    <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-4 min-h-[300px]">

      <h2 className="text-xl font-bold text-cyan-400 mb-4">
        {title}
      </h2>

      <div className="space-y-3">

        {content.map((item, index) => (

          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: -40,
              scale: 0.5
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.5
            }}
            className="bg-gradient-to-r from-violet-700 to-cyan-700 rounded-xl p-3 shadow-xl"
          >
            {item}
          </motion.div>

        ))}

      </div>

    </div>
  );
}