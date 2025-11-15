'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center px-6 md:px-12 py-20 bg-section-gray"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Left: Text Content (60%) */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-3 space-y-8"
        >
          <h2 className="font-bold text-[clamp(2rem,6vw,4.5rem)] leading-tight">
            Markets change. Trends fade.
            <br />
            But your story remains forever.
          </h2>

          <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-gray leading-relaxed font-[var(--font-pretendard)]">
            시장은 굿즈로 넘쳐나지만, 팬들은 진정성에 목마릅니다.
          </p>

          <p className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-neon-green leading-relaxed">
            We discover your core MOTIVE,
            <br />
            and transform it into timeless WORKS.
          </p>

          <p className="text-[clamp(1.25rem,3vw,2rem)] font-bold leading-relaxed font-[var(--font-pretendard)]">
            우리는 상품이 아닌,
            <br />
            당신의 모티브를 브랜드로 만듭니다.
          </p>
        </motion.div>

        {/* Right: Visual (40%) */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-2 flex items-center justify-center"
        >
          <div className="text-[clamp(8rem,20vw,16rem)] select-none opacity-30 hover:opacity-100 transition-opacity duration-500 cursor-hover">
            ✦
          </div>
        </motion.div>
      </div>
    </section>
  );
}
