"use client";

import { motion } from "framer-motion";

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  techStack: string[];
}

const experiences: Experience[] = [
  {
    company: "Unified Mentor Pvt. Ltd.",
    role: "Full Stack Web Development Intern",
    period: "Jan 2025 – July 2025",
    location: "Gurugram",
    description: [
      "Optimized frontend rendering and API response handling, improving load times and UI responsiveness through targeted code refactoring",
      "Developed and integrated RESTful APIs with MongoDB, improving data processing workflows",
      "Resolved critical bugs and design inconsistencies across multiple pages, delivering a polished user experience",
      "Participated in code reviews and collaborated with team members on feature implementation",
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    company: "Indian Railways (CRIS)",
    role: "Software Development Intern",
    period: "June 2023 – July 2023",
    location: "Varanasi",
    description: [
      "Developed and improved UI components using React and JavaScript",
      "Consumed backend REST APIs to integrate data into user interfaces",
      "Enhanced UI responsiveness and fixed bugs in railway ticketing and operations modules",
      "Collaborated with backend teams to ensure smooth API integration",
    ],
    techStack: ["React", "JavaScript", "REST APIs"],
  },
];

function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-bg-secondary border border-border-primary rounded-lg p-6 md:p-8"
    >
      <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-1">
        {experience.company}
      </h3>
      <p className="text-base md:text-lg text-accent-primary font-medium mb-2">
        {experience.role}
      </p>
      <p className="text-sm font-mono text-text-tertiary mb-6">
        {experience.period} · {experience.location}
      </p>

      <ul className="space-y-3 mb-6">
        {experience.description.map((item, i) => (
          <li key={i} className="text-sm text-text-secondary flex items-start">
            <span className="text-accent-primary mr-2 mt-1">•</span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {experience.techStack.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-xs font-mono bg-bg-tertiary text-text-secondary rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            {"<Experience />"}
          </h2>
          <div className="w-12 h-0.5 bg-accent-primary mb-16"></div>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
