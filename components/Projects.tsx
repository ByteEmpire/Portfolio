"use client";

import { motion } from "framer-motion";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  outcome: string;
  techStack: string[];
  links: {
    github?: string;
    demo?: string;
  };
}

const projects: Project[] = [
  {
    title: "QuickCare",
    subtitle: "Healthcare Appointment Platform",
    description:
      "Built a full-stack healthcare platform where patients can discover doctors, book appointments, and make secure payments. The system handles real-time availability checking, appointment scheduling, and payment processing through Razorpay.",
    details: [
      "Three role-based dashboards (Patient, Doctor, Admin) with distinct workflows",
      "JWT authentication with secure password hashing",
      "REST API built with Node.js and Express.js, connected to MongoDB",
      "Cloudinary integration for medical document uploads",
      "Razorpay payment gateway integration",
      "Responsive UI built with React and Tailwind CSS",
    ],
    outcome:
      "Tested with 100+ users. Reduced manual scheduling workflows by enabling direct appointment booking with instant confirmation.",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Cloudinary",
      "Tailwind",
    ],
    links: {
      github: "https://github.com/ByteEmpire/QuickCare",
      demo: "https://quikcare.netlify.app/",
    },
  },
  {
    title: "Gupshup",
    subtitle: "Real-Time Chat Application",
    description:
      "A WebSocket-based messaging platform with real-time message delivery, typing indicators, and online presence tracking. Handles concurrent users with sub-200ms message latency.",
    details: [
      "Socket.io for bidirectional real-time communication",
      "JWT authentication and session management",
      "MongoDB for message persistence and user data",
      "Cloudinary for profile image hosting",
      "Real-time presence system showing online/offline status",
      "Message read receipts and typing indicators",
    ],
    outcome:
      "Load-tested with 50+ concurrent connections. Average message latency under 200ms.",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Cloudinary",
      "Tailwind",
      "DaisyUI",
    ],
    links: {
      github: "https://github.com/ByteEmpire/ChatApp",
      demo: "https://chatapp-93sn.onrender.com/",
    },
  },
  {
    title: "GlucoCheck Pro",
    subtitle: "Glucose Prediction System",
    description:
      "An ML-powered tool for diabetes management that predicts blood glucose levels based on historical patient data. Built as an end-to-end machine learning pipeline with an interactive web dashboard.",
    details: [
      "Trained XGBoost classifier on 1000+ glucose monitoring records",
      "Built preprocessing pipeline with Scikit-learn for feature engineering",
      "Developed Streamlit web interface for real-time predictions",
      "Created Plotly visualizations for trend analysis and pattern detection",
      "Achieved 92% prediction accuracy on test data",
    ],
    outcome:
      "Provides personalized glucose trend insights and alerts for diabetic patients.",
    techStack: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "XGBoost",
      "Plotly",
      "Pandas",
    ],
    links: {
      github: "https://github.com/ByteEmpire/GlucoCheck-Pro",
      demo: "https://glucocheck.streamlit.app/",
    },
  },
];

const MotionDiv = motion.div;

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="bg-bg-secondary border border-border-primary rounded-lg p-6 md:p-8 transition-all duration-200 hover:border-accent-primary/50"
    >
      <h3 className="text-xl md:text-2xl font-semibold text-text-primary mb-1">
        {project.title}
      </h3>
      <p className="text-sm md:text-base text-accent-primary font-medium mb-4">
        {project.subtitle}
      </p>

      <p className="text-text-secondary mb-6 leading-relaxed">
        {project.description}
      </p>

      <div className="mb-6">
        <p className="text-sm font-semibold text-text-primary mb-3">
          Technical Implementation:
        </p>
        <ul className="space-y-2">
          {project.details.map((detail, i) => (
            <li key={i} className="text-sm text-text-secondary flex items-start">
              <span className="text-accent-primary mr-2 mt-1">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <p className="text-sm font-semibold text-text-primary mb-2">
          Outcome:
        </p>
        <p className="text-sm text-text-secondary leading-relaxed">
          {project.outcome}
        </p>
      </div>

      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono bg-bg-tertiary text-text-secondary rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Secure external links */}
      <div className="flex gap-4">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-primary hover:text-accent-hover transition-colors text-sm font-medium inline-flex items-center gap-1"
          >
            GitHub →
          </a>
        )}

        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-success hover:text-success/80 transition-colors text-sm font-medium inline-flex items-center gap-1"
          >
            Live Demo →
          </a>
        )}
      </div>
    </MotionDiv>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            {"<Projects />"}
          </h2>
          <div className="w-12 h-0.5 bg-accent-primary mb-16" />
        </MotionDiv>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
