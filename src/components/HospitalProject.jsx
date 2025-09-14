import React from "react";
import { motion } from "framer-motion";
import "../styles/HospitalProject.css";

export default function HospitalProject() {
  return (
    <motion.section
      id="hospital"
      className="hospital-section"
      initial={{ opacity: 0, x: 300 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.5 }}
    >
      {/* 🏥 Background Layer */}
      <div
        style={{
          backgroundImage: "url('/hospital-wave.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="hospital-wrapper">
        {/* 🩺 Project Image */}
        <motion.img
          src="/hospital.png"
          alt="Hospital Dashboard"
          className="hospital-image"
          initial={{ x: 300, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        />

        {/* 🧠 Project Content */}
        <motion.div
          className="hospital-content"
          initial={{ x: 300, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          <h2 className="hospital-title">Hospital Management System – Priority Scheduling Based</h2>
          <p className="hospital-description">
            A Python-MySQL application that streamlines patient care using priority-based scheduling.
          </p>
          <ul className="hospital-list">
            <li>Tkinter GUI for patient registration, room allocation, and real-time monitoring</li>
            <li>Priority Scheduling to ensure critical patients receive faster treatment</li>
            <li>Aging mechanism to prevent starvation of low-priority patients</li>
            <li>Dynamic room allocation and MySQL integration for secure data storage</li>
            <li>Automates patient queue management and treatment order</li>
          </ul>
          <div className="hospital-buttons">
            
            <a href="https://github.com/Elgin-dev/OS_project" className="btn-primary">GitHub Repo</a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
