import React from "react";
import Hero from "./components/Hero";
import QuantumProject from "./components/QuantumProject";
import Contact from "./components/Contact";
import "./index.css";
import About from "./components/About";
import SmartFarmProject from "./components/SmartFarmProject";
import HospitalProject from "./components/HospitalProject";
import TechStack from "./components/TechStack";


function App() {
  return (
    <div>
      <Hero />
      <About />
      <QuantumProject />
      <SmartFarmProject/>
      <HospitalProject />
      <TechStack/>
      <Contact />
      
    </div>
  );
}


export default App;
