'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function TheRealitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const problems = [
    { from: '막대한 초기 투자', to: '재고 리스크' },
    { from: '품질 타협', to: '브랜드 가치 하락' },
    { from: '운영 지옥', to: '창작 시간 감소' },
    { from: '플랫폼 의존', to: '내 브랜드 없음' },
  ];

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 py-20"
    >
      <div className="max-w-6xl w-full text-center space-y-16">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0, duration: 0.6, ease: "easeOut" }}
          className="font-bold text-[clamp(1.5rem,4vw,2.5rem)] text-neon-green"
        >
          YOU SHOULDN'T HAVE TO CHOOSE BETWEEN
        </motion.h2>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ delay: (index + 1) * 0.15, duration: 0.6, ease: "easeOut" }}
              className="group space-y-4"
            >
              <div className="text-[clamp(1.25rem,3vw,1.75rem)] font-medium text-white/80">
                {problem.from}
              </div>
              <div className="text-neon-green text-[clamp(2rem,5vw,3rem)] font-bold">
                →
              </div>
              <div className="text-[clamp(1.25rem,3vw,1.75rem)] font-medium text-white/80">
                {problem.to}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.75, duration: 0.6, ease: "easeOut" }}
          className="pt-12"
        >
          <h3 className="font-bold text-[clamp(2.5rem,8vw,6rem)] leading-none">
            We solved this.
          </h3>
        </motion.div>
      </div>
    </section>
  );
}
