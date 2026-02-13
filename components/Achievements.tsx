"use client";

import { motion } from "framer-motion";

// Animation constants
const ANIMATION_DURATION = 0.5;
const STAGGER_DELAY = 0.1;

interface Achievement {
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl?: string;
  icon: string;
}

const achievements: Achievement[] = [
  {
    title: "LeetCode Knight",
    issuer: "LeetCode",
    date: "2023",
    description:
      "Achieved Knight status with a rating of 1898, ranking in the top ~4% globally among 800K+ active competitive programmers.",
    credentialUrl: "https://leetcode.com/u/Shubhranshu_111/",
    icon: "🏆",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "2025",
    description:
      "Certified in AI foundations covering machine learning, deep learning, generative AI, and OCI AI services (1Z0-1122-25).",
    credentialUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=AA97CB331A0930DA964556B9EFB992FE49AA9C6A450B7A8E21AEC4068A05EEFC",
    icon: "🎓",
  },
  {
    title: "Top Performer – Full Stack Web Development Internship",
    issuer: "Unified Mentor Pvt. Ltd.",
    date: "2025",
    description:
      "Recognized as a Top Performer for consistent delivery, problem-solving, and measurable impact across assigned projects during the internship.",
    icon: "🏅",
  },
];

const MotionDiv = motion.div;

function AchievementCard({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: ANIMATION_DURATION, delay: index * STAGGER_DELAY }}
      className="bg-bg-secondary border border-border-primary rounded-lg p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <div
          className="text-4xl"
          role="img"
          aria-label={`${achievement.title} icon`}
        >
          {achievement.icon}
        </div>

        <div className="flex-1">
          <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-1">
            {achievement.title}
          </h3>

          <p className="text-sm md:text-base text-accent-primary font-medium mb-2">
            {achievement.issuer}
          </p>

          <p className="text-xs md:text-sm font-mono text-text-tertiary mb-4">
            {achievement.date}
          </p>

          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            {achievement.description}
          </p>

          {achievement.credentialUrl && achievement.credentialUrl !== "#" && (
            <a
              href={achievement.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${achievement.title} credential on ${achievement.issuer}`}
              className="text-accent-primary hover:text-accent-hover transition-colors text-sm font-medium inline-flex items-center gap-1"
            >
              View Credential →
            </a>
          )}
        </div>
      </div>
    </MotionDiv>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: ANIMATION_DURATION }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            {"<Achievements />"}
          </h2>
          <div className="w-12 h-0.5 bg-accent-primary mb-16" />
        </MotionDiv>

        <div className="space-y-6">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.title}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
