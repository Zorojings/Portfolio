"use client"; // Required for Framer Motion

import Sidebar from '../components/Sidebar';
import ProjectCard from '../components/ProjectCard'; // Import your component
import { motion, Variants } from 'framer-motion'; // Import motion

// --- Framer Motion Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger the project cards
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};
// --- End Framer Motion Variants ---

// 1. Updated your projects array to include a 'link'
const projects = [
  { 
    title: 'VidShare App', 
    desc: 'Short video sharing mobile app built with React Native and Appwrite. Profiles, uploads, likes, and realtime feed.', 
    tech: ['React Native','Appwrite','Expo','TypeScript','Tailwind CSS','Node.js'],
    link: 'https://github.com/Zorojings/VidShare' // (Example link, change to yours)
  },
  { 
    title: 'Car Rental System', 
    desc: 'PHP + MySQL car booking system with admin panel and booking management.', 
    tech: ['HTML','CSS','JavaScript','PHP','MySQL'],
    link: 'https://github.com/Zorojings/CarRental' // (Example link, change to yours)
  },
  { 
    title: 'Water Level Monitoring (IoT)', 
    desc: 'Sensor-based water level system with automatic pump control and mobile notifications.', 
    tech: ['Arduino','MQTT', 'Arduino IDE','Blynk','ESP8266','C++ (Arduino language)'],
    link: 'https://github.com/Zorojings/IoT-Water' // (Example link, change to yours)
  }
];

export default function Projects() {
  return (
    // 2. Apply dark theme
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Sidebar current="/projects" />
    
      <main className="md:ml-64 md:w-[calc(100%-16rem)] w-full overflow-x-hidden">
        <section className="container py-16 px-4 md:py-24">
          
          {/* 4. Use the global 'card' class for the main container */}
          <motion.div
            className="card"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-extrabold mb-10"
              variants={itemVariants}
            >
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Projects</span>
            </motion.h2>

            <motion.div 
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
              variants={containerVariants} // Stagger children
            >
              {projects.map(p => (
                // 5. Pass data and variants to your ProjectCard
                <ProjectCard 
                  key={p.title} 
                  {...p} 
                  variants={itemVariants} 
                />
              ))}
            </motion.div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}