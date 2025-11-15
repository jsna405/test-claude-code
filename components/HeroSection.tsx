'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12">
      <div className="max-w-6xl w-full text-center space-y-8 md:space-y-12">
        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0, duration: 0.8, ease: "easeOut" }}
          className="font-[var(--font-logo)] text-[clamp(3rem,12vw,9rem)] leading-none tracking-tight text-white"
        >
          MotiveWorks
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="font-bold text-[clamp(1.5rem,5vw,3.5rem)] leading-tight"
        >
          We Don't Make Goods.
          <br />
          We Craft Your Motive.
        </motion.h2>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="space-y-2 text-[clamp(1rem,2.5vw,1.5rem)] text-gray font-normal max-w-3xl mx-auto"
        >
          <p>Your art deserves more than merch.</p>
          <p className="font-[var(--font-pretendard)]">
            팬들이 입고 싶어하는 브랜드, 이미 당신 안에 있습니다.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        >
          <a
            href="#contact"
            className="inline-block px-8 py-4 md:px-12 md:py-6 text-lg md:text-xl font-semibold bg-pure-black text-neon-green border-2 border-neon-green transition-all duration-300 hover:bg-neon-green hover:text-pure-black cursor-hover"
          >
            Start Your Journey →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
