import React from "react";
import { motion } from "framer-motion";
import "../styles/Contact.css";

const contactItems = [
  {
    icon: "/email-icon.png",
    label: "Email",
    content: "elgine@karunya.edu.in",
    link: "mailto:elgine@karunya.edu.in",
  },
  {
    icon: "/github.png",
    label: "GitHub",
    content: "github.com/Elgin-dev",
    link: "https://github.com/Elgin-dev",
  },
  {
    icon: "/phone-icon.png",
    label: "Phone",
    content: "+91 9486289673",
  },
  {
    icon: "/location-icon.png",
    label: "Location",
    content: "Coimbatore, Tamil Nadu",
  },
];

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="contact-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.5 }}
    >
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-description">
        Whether you're a recruiter, collaborator, or fellow tech enthusiast—I'd love to connect.
      </p>

      <div className="contact-details">
        {contactItems.map((item, index) => (
          <motion.div
            key={item.label}
            className="contact-item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
            viewport={{ once: false, amount: 0.5 }}
          >
            <img src={item.icon} alt={item.label} className="contact-icon" />
            {item.link ? (
              <a href={item.link} className="contact-link" target="_blank" rel="noopener noreferrer">
                {item.content}
              </a>
            ) : (
              <span className="contact-text">{item.content}</span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
