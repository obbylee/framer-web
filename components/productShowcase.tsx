"use client";

import Image from "next/image";
import productImage from "@/assets/product-image.png";
import pyramidImage from "@/assets/pyramid.png";
import tubeImage from "@/assets/tube.png";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function ProductShowcase() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-b from-[#ffffff] to-[#d2dcff overflow-x-clip"
    >
      <div className="container mx-auto px-5 lg:px-20">
        <div className="section-heading">
          <div className="flex justify-center">
            <div className="tag">Boost your productivity</div>
          </div>
          <h2 className="mt-5 section-title">
            A more effective way to track progress
          </h2>

          <p className="mt-5 section-descriptions">
            Effortlessly turn your ideas into fully functional, responsive, SaaS
            website in just minutes with this template.
          </p>
        </div>

        <div className="relative">
          <Image src={productImage} alt="product image" className="mt-10" />
          <motion.img
            src={pyramidImage.src}
            alt="pyramid"
            width={262}
            height={262}
            className="hidden md:block absolute -right-36 -top-32"
            style={{ translateY: translateY }}
          />
          <motion.img
            src={tubeImage.src}
            alt="tube"
            width={248}
            height={248}
            className="hidden md:block absolute bottom-24 -left-36"
            style={{ translateY: translateY }}
          />
        </div>
      </div>
    </section>
  );
}
