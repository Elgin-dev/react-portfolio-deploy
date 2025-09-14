import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const techCategories = [
  {
    name: "Programming Languages",
    stacks: [
      { name: "Python", icon: "/assets/TechStackIcons/python.png" },
      { name: "C", icon: "/assets/TechStackIcons/C.webp" },
      { name: "JavaScript", icon: "/assets/TechStackIcons/javascript.webp" },
    ],
  },
  {
    name: "Web Development",
    stacks: [
      { name: "React.js", icon: "/assets/TechStackIcons/react.png" },
      { name: "HTML", icon: "/assets/TechStackIcons/html.png" },
      { name: "CSS", icon: "/assets/TechStackIcons/css.png" },
      { name: "Node.js", icon: "/assets/TechStackIcons/node.webp" },
      { name: "Express.js", icon: "/assets/TechStackIcons/express.webp" },
    ],
  },
  {
    name: "Databases",
    stacks: [
      { name: "MongoDB", icon: "/assets/TechStackIcons/mongodb.jpg" },
      { name: "MySQL", icon: "/assets/TechStackIcons/mysql.webp" },
    ],
  },
  {
    name: "AI / ML / Quantum",
    stacks: [
      { name: "TensorFlow", icon: "/assets/TechStackIcons/tensorflow.png" },
      { name: "Keras", icon: "/assets/TechStackIcons/keras.webp" },
      { name: "Pennylane", icon: "/assets/TechStackIcons/pennylane.webp" },
    ],
  },
  {
    name: "IoT & Embedded",
    stacks: [
      { name: "Arduino", icon: "/assets/TechStackIcons/arduino.webp" },
      { name: "ESP32", icon: "/assets/TechStackIcons/esp32.png" },
      { name: "Raspberry Pi", icon: "/assets/TechStackIcons/raspberrypi.webp" },
    ],
  },
];

export default function TechStack() {
  return (
    <AnimatePresence>
      <motion.div
      id="techstack" 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ backgroundColor: "#0f172a", padding: "4rem", color: "white", textAlign: "center" }}
      >
        <motion.h2
          style={{ color: "#38bdf8", marginBottom: "2rem" }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
        >
          Tech Stack & Tools
        </motion.h2>

        {techCategories.map((category, catIndex) => (
          <motion.div
            key={category.name}
            style={{ marginBottom: "3rem" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: catIndex * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 style={{ color: "#f472b6", marginBottom: "1rem" }}>{category.name}</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
              {category.stacks.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  style={{
                    textAlign: "center",
                    padding: "1rem",
                    borderRadius: "8px",
                    backgroundColor: "#1e293b",
                    boxShadow: "0 0 10px rgba(56, 189, 248, 0.2)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 0 20px rgba(56, 189, 248, 0.5)",
                  }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    style={{ width: "80px", height: "80px", objectFit: "contain" }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/assets/TechStackIcons/fallback.png";
                    }}
                  />
                  <p style={{ marginTop: "0.5rem", color: "#cbd5e1", fontSize: "1rem" }}>{tech.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
