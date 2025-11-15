'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function HowWeWorkSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      number: '01',
      title: 'DISCOVER',
      subtitle: 'Why와 스토리를 발굴합니다',
      deliverables: 'Motive Statement, Narrative Pillars',
    },
    {
      number: '02',
      title: 'DESIGN',
      subtitle: '모티브를 브랜드로 구현합니다',
      deliverables: 'Brand Kit, 제품 컨셉 보드',
    },
    {
      number: '03',
      title: 'CRAFT',
      subtitle: '100% 선주문으로 제작합니다',
      deliverables: '최고의 퀄리티, 제로 리스크',
    },
    {
      number: '04',
      title: 'LAUNCH',
      subtitle: '독립 D2C 스토어를 오픈합니다',
      deliverables: '운영·배송·CS 전담',
    },
    {
      number: '05',
      title: 'AMPLIFY',
      subtitle: '데이터 기반으로 확장합니다',
      deliverables: '콜라보 기획, 지속 가능한 성장',
    },
  ];


  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 py-20 bg-section-gray"
    >
      <div className="max-w-5xl w-full space-y-20">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0, duration: 0.8, ease: "easeOut" }}
          className="text-center font-bold text-[clamp(2.5rem,7vw,5rem)] leading-tight"
        >
          You create. We build.
        </motion.h2>

        {/* Steps */}
        <div className="space-y-16 md:space-y-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ delay: (index + 1) * 0.1, duration: 0.8, ease: "easeOut" }}
              className="relative border-l-[5px] border-neon-green pl-8 md:pl-12 space-y-4"
            >
              {/* Number */}
              <div className="text-[clamp(3rem,10vw,6rem)] font-bold text-neon-green/20 leading-none">
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-[clamp(1.75rem,5vw,3rem)] font-bold tracking-wider">
                {step.title}
              </h3>

              {/* Subtitle */}
              <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-gray font-[var(--font-pretendard)]">
                {step.subtitle}
              </p>

              {/* Deliverables */}
              <p className="text-[clamp(0.875rem,2vw,1rem)] text-neon-green font-medium">
                → {step.deliverables}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="text-center pt-12"
        >
          <p className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-neon-green">
            From vision to legacy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
