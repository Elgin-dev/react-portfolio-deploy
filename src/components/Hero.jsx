import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* 👤 Profile Image */}
        <img
          src="/elgin.jpeg"
          alt="Elgin EB"
          className="hero-image"
        />

        <h1 className="hero-title">Elgin EB</h1>

        <p className="hero-subtitle">
          <Typewriter
            words={[
              "AI & ML Engineer",
              "Frontend Innovator",
              "Quantum Explorer",
              "IoT Developer"
            ]}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </p>

        {/* 🚀 Button Group */}
        <div className="hero-buttons">
          <a href="#about" className="hero-button">About Me</a>
          <a href="#quantum" className="hero-button">Explore Projects</a>
          <a href="#techstack" className="hero-button">Tech Stack</a>
          <a href="#contact" className="hero-button">Contact</a>
        </div>

        {/* 🔗 Social Links */}
        <div className="hero-socials">
          <a href="https://www.linkedin.com/in/elgineb/" target="_blank" rel="noopener noreferrer">
            <img src="/linkedin.webp" alt="LinkedIn" className="social-icon" />
          </a>
          <a href="https://github.com/Elgin-dev" target="_blank" rel="noopener noreferrer">
            <img src="/github.png" alt="GitHub" className="social-icon" />
          </a>
          <a href="https://leetcode.com/u/EGB09/" target="_blank" rel="noopener noreferrer">
            <img src="/leetcode.png" alt="LeetCode" className="social-icon" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
