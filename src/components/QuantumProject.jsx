import React from "react";
import { motion } from "framer-motion";
import "../styles/QuantumProject.css";

export default function QuantumProject() {
  return (
    <motion.section
      id="quantum"
      className="quantum-section"
      initial={{ opacity: 0, x: 300 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.5 }}
    >
      {/* 🌊 Background Image */}
      <div
        style={{
          backgroundImage: "url('/tech-wave.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="quantum-wrapper">
        {/* 🧠 Quantum Image */}
        <motion.img
          src="/quantum.webp"
          alt="Quantum Visual"
          className="quantum-image"
          initial={{ x: 300, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        />

        {/* 🚀 Project Content */}
        <motion.div
          className="quantum-content"
          initial={{ x: 300, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          <h2 className="quantum-title">Quantum Retinopathy Classifier</h2>
          <p className="quantum-description">
            A hybrid pipeline using <strong>ResNet-9</strong>,{" "}
            <strong>Quantum Neural Networks (QNN)</strong>, and{" "}
            <strong>SMOTE</strong> to improve diabetic retinopathy detection.
          </p>
          <ul className="quantum-list">
            <li>ResNet-50 for feature extraction</li>
            <li>QNN for quantum-enhanced classification</li>
            <li>SMOTE for synthetic minority oversampling</li>
          </ul>
          <div className="quantum-buttons">
            
            <a href="https://github.com/Elgin-dev/QML" className="btn-primary1">GitHub Repo</a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
