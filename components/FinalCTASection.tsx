'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 py-20"
    >
      <div className="max-w-4xl w-full text-center space-y-12">
        {/* Main Question */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0, duration: 0.8, ease: "easeOut" }}
          className="font-bold text-[clamp(2.5rem,8vw,6rem)] leading-tight"
        >
          WHAT IS YOUR MOTIVE?
        </motion.h2>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="space-y-2 text-[clamp(1.25rem,3vw,1.75rem)] font-medium text-gray"
        >
          <p>Craft your motive.</p>
          <p>Let's build it together.</p>
        </motion.div>

        {/* Email Button */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          <a
            href="mailto:hello@motiveworks.co"
            className="inline-block px-8 py-4 md:px-12 md:py-6 text-lg md:text-xl font-semibold bg-transparent text-neon-green border-2 border-neon-green transition-all duration-300 hover:bg-neon-green hover:text-pure-black cursor-hover"
          >
            hello@motiveworks.co
          </a>
        </motion.div>
      </div>
    </section>
  );
}
