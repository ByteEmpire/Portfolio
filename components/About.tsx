"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            {"<About />"}
          </h2>
          <div className="w-12 h-0.5 bg-accent-primary mb-12"></div>

          {/* Profile Image */}
          <div className="flex justify-center mb-10">
            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border border-border-primary">
              <Image
                src="/profile.jpg"
                alt="Profile photo"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-6 text-text-secondary leading-relaxed">
            <p>
              Computer Science and Artificial Intelligence (CS & AI) graduate from
              IIIT Lucknow (2025). Full-stack engineer with experience in React,
              Next.js, Node.js, MongoDB, Java, and Python.
            </p>

            <p>
              I build systems that scale, solve algorithmic problems (LeetCode
              Knight, 1898), and focus on writing production-quality code.
              Recently recognized as a top performer at Unified Mentor Private
              Limited.
            </p>

            <p>
              Looking for software engineering roles where I can contribute to
              real products.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
