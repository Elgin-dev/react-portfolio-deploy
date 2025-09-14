import React from "react";
import { motion } from "framer-motion";
import "../styles/SmartFarmProject.css";

export default function SmartFarmProject() {
  return (
    <motion.section
      id="smartfarm"
      className="smartfarm-section"
      initial={{ opacity: 0, x: 300 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.5 }}
    >
      {/* 🌾 Background Layer */}
      <div
        style={{
          backgroundImage: "url('/farm-wave.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="smartfarm-wrapper">
        {/* 🌿 SmartFarm Image */}
        <motion.img
          src="/smartfarm.jpg"
          alt="SmartFarm Dashboard"
          className="smartfarm-image"
          initial={{ x: 300, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        />

        {/* 🚜 Project Content */}
        <motion.div
          className="smartfarm-content"
          initial={{ x: 300, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          <h2 className="smartfarm-title">SmartFarm – A MERN-based Smart Agriculture Platform</h2>
          <p className="smartfarm-description">
            A full-stack web application enabling farmers to monitor and manage farm activities digitally.
          </p>
          <ul className="smartfarm-list">
            <li>MERN stack (MongoDB, Express, React, Node.js) for scalable architecture</li>
            <li>IoT integration for real-time weather and soil data monitoring</li>
            <li>Smart dashboard for crop planning, irrigation insights, and resource management</li>
          </ul>
          <div className="smartfarm-buttons">
            
            <a href="https://github.com/Elgin-dev/smart-farm-mern" className="btn-primary2">GitHub Repo</a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
