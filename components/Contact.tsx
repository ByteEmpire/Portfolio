"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            {"<Contact />"}
          </h2>
          <div className="w-12 h-0.5 bg-accent-primary mb-12"></div>

          <p className="text-lg md:text-xl text-text-primary mb-8">
            Let's Connect
          </p>

          <p className="text-text-secondary mb-8 leading-relaxed">
            Recent graduate from IIIT Lucknow, open to software engineering roles.
          </p>

          <div className="space-y-4 mb-12">
            <div>
              <a
                href="mailto:kashyap.sk963@gmail.com"
                className="text-accent-primary hover:text-accent-hover transition-colors text-base md:text-lg font-medium"
              >
                kashyap.sk963@gmail.com
              </a>
            </div>

            <div className="flex flex-wrap gap-4 text-sm md:text-base">
              <a
                href="https://www.linkedin.com/in/codeoptimise/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-primary hover:text-accent-hover transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-text-tertiary">·</span>
              <a
                href="https://github.com/ByteEmpire"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-primary hover:text-accent-hover transition-colors"
              >
                GitHub
              </a>
              <span className="text-text-tertiary">·</span>
              <a
                href="https://leetcode.com/u/Shubhranshu_111/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-primary hover:text-accent-hover transition-colors"
              >
                LeetCode
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-border-primary">
            <p className="text-sm font-mono text-text-tertiary mb-2">
              Built with Next.js, TypeScript, Tailwind CSS
            </p>
            <p className="text-sm text-text-tertiary">
              © 2025 Shubhranshu Kumar
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
