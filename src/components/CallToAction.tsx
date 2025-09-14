'use client';

import ArrowIcon from '@/assets/arrow-right.svg';
import startImage from '@/assets/star.png';
import springImage from '@/assets/spring.png';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const CallToAction = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-white to-[#D2DCFF] py-24 overflow-x-clip"
    >
      <div className="px-6 lg:px-20 3xl:px-0">
        <div className="section-heading relative">
          <h2 className="section-title">Sign up for Free Today</h2>
          <p className="section-desc mt-5">
            Celebrate the joy of accomplishment with an app designed to track
            your progress and motivare your efforts
          </p>
          <motion.img
            src={startImage.src}
            width={360}
            alt="Star Image"
            className="absolute -left-[350px] -top-[137px]"
            style={{
              translateY,
            }}
          />
          <motion.img
            src={springImage.src}
            width={360}
            alt="Spring Image"
            className="absolute -right-[331px] -top-[19px] "
            style={{
              translateY,
            }}
          />
        </div>
        <div className="flex gap-2 mt-10 justify-center">
          <button className="btn btn-primary">Get for Free</button>
          <button className="btn btn-text">
            <span>Learn More</span>
            <Image src={ArrowIcon} alt="arrowIcon" width={20} height={20} />
          </button>
        </div>
      </div>
    </section>
  );
};
