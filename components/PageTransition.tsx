"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 15,
  },
  enter: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -15,
  },
};

const sectionVariants = {
  initial: {
    opacity: 0,
    y: 30,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
};

const staggerContainerVariants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      animate="enter"
      exit="exit"
      variants={pageVariants}
    >
      {children}
    </motion.div>
  );
}

export function SectionAnimation({ children }: PageTransitionProps) {
  return (
    <motion.section
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-100px" }}
      variants={sectionVariants}
    >
      {children}
    </motion.section>
  );
}

export function StaggerContainer({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainerVariants}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children }: PageTransitionProps) {
  return (
    <motion.div variants={sectionVariants}>
      {children}
    </motion.div>
  );
}

const fadeInScaleVariants = {
  initial: {
    opacity: 0,
    scale: 0.97,
  },
  whileInView: {
    opacity: 1,
    scale: 1,
  },
};

export function FadeInScale({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeInScaleVariants}
    >
      {children}
    </motion.div>
  );
}

const slideInLeftVariants = {
  initial: {
    opacity: 0,
    x: -40,
  },
  whileInView: {
    opacity: 1,
    x: 0,
  },
};

const slideInRightVariants = {
  initial: {
    opacity: 0,
    x: 40,
  },
  whileInView: {
    opacity: 1,
    x: 0,
  },
};

export function SlideInLeft({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-100px" }}
      variants={slideInLeftVariants}
    >
      {children}
    </motion.div>
  );
}

export function SlideInRight({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-100px" }}
      variants={slideInRightVariants}
    >
      {children}
    </motion.div>
  );
}
