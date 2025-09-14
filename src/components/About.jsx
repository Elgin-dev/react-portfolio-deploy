import React from "react";
import { motion } from "framer-motion";
import "../styles/About.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <motion.div
        className="about-content"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.5 }}
      >
        <h2 className="about-title">About Me</h2>
        <p className="about-description">
          I'm Elgin EB, I am a passionate developer specializing in AI, Quantum Computing, IoT, and Python-based solutions. With hands-on projects in healthcare and smart systems and strong problem-solving skills on LeetCode, I focus on building innovative and impactful applications.
        
        </p>
      </motion.div>
    </section>
  );
}
