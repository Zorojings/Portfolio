"use client"; // REQUIRED: For Framer Motion

import Sidebar from "./components/Sidebar";
import Link from 'next/link';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

// Import icons
import {
  FaCode,
  FaPhp,
  FaPython,
  FaReact,
  FaGithub
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiAppwrite,
  SiCanva,
  SiAdobephotoshop
} from 'react-icons/si';

// --- Framer Motion Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};
const skillItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};
const buttonVariants: Variants = {
  hover: { scale: 1.05, boxShadow: '0px 0px 12px rgba(99, 102, 241, 0.4)' },
  tap: { scale: 0.95 },
};
// --- End Framer Motion Variants ---

const skillsData = [
  { name: "Frontend", icon: <FaCode /> },
  { name: "PHP", icon: <FaPhp /> },
  { name: "Python", icon: <FaPython /> },
  { name: "React Native", icon: <FaReact /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Appwrite", icon: <SiAppwrite /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "Canva", icon: <SiCanva /> },
  { name: "Photo Editor", icon: <SiAdobephotoshop /> },
];

export default function Home() {

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      
      <Sidebar current="/" />

      <main className="md:ml-64 md:w-[calc(100%-16rem)] w-full overflow-x-hidden">

        
        {/* --- Hero Section --- */}
        <section className="container py-16 px-4 md:py-24">
          <motion.div
            className="card"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center justify-between">
              
              <div className="flex-1 pr-4"> 
                <motion.h1 
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2" 
                  variants={itemVariants}
                >
                  Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Lika Y Sangtam</span>
                </motion.h1>
                <motion.p 
                  className="text-lg sm:text-xl text-gray-400 mb-4" 
                  variants={itemVariants}
                >
                  Mobile & Web Developer
                </motion.p>
                <motion.p 
                  className="text-base sm:text-lg text-gray-300 max-w-xl mb-8" 
                  variants={itemVariants}
                >
                  Enthusiastic developer skilled in crafting intuitive mobile and dynamic web experiences.
                </motion.p>
                
                {/* 4. Made buttons stack on tiny screens */}
                <motion.div 
                  className="mt-6 flex flex-col sm:flex-row gap-4" 
                  variants={itemVariants}
                >
                  <motion.div
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                   <Link 
                      href="/projects"
                      className="
                        inline-block px-6 py-3 sm:px-8 sm:py-3 rounded-full 
                        bg-gradient-to-r from-blue-500 to-purple-600 
                        text-white font-semibold text-base sm:text-lg
                        transition-all duration-300
                        hover:from-blue-400 hover:to-purple-500
                        hover:text-white
                      ">
                      See Projects
                   </Link>
                  </motion.div> 
                   
                  <motion.div
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <a
                      href="/images/Resume.pdf"
                      download
                      className="
                        inline-block px-6 py-3 sm:px-8 sm:py-3 rounded-full 
                        bg-gradient-to-r from-emerald-500 to-purple-600
                        text-white font-semibold text-base sm:text-lg
                        transition-all duration-300
                        hover:from-emerald-400 hover:to-purple-500
                        hover:text-white
                      "
                    >
                      Download Resume
                    </a>
                  </motion.div>

                  <motion.div
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Link href="/contact" className="inline-block px-6 py-3 sm:px-8 sm:py-3 rounded-full border border-gray-600 text-gray-200 font-semibold text-base sm:text-lg hover:border-gray-400 hover:text-white transition-all duration-300">
                      Contact
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              {/* Profile Picture / Avatar */}
              {/* 5. Removed 'mt-10 md:mt-0' and made image size responsive */}
              <motion.div 
                className="flex-shrink-0 relative" 
                variants={itemVariants}
              >
                <div 
                  className="w-28 h-28 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-1 
                             shadow-lg shadow-purple-500/40 
                             transition-all duration-500 hover:scale-105"
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-gray-800 relative">
                    <Image
                      src="/images/lika_profile.jpeg" 
                      alt="Lika Y Sangtam Profile"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* --- Skills Section --- */}
        <section className="container py-12 px-4 md:py-16">
          <motion.h3 className="text-3xl font-bold mb-6 text-center md:text-left" variants={itemVariants} initial="hidden" animate="visible">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Skills</span>
          </motion.h3>
          <motion.div
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {skillsData.map((skill) => (
              <motion.div
                key={skill.name}
                className="card p-6 rounded-xl bg-gray-800 shadow-md border border-gray-700 
                           flex flex-col items-center justify-center gap-3
                           hover:bg-gray-700 hover:border-purple-500 transition-all duration-300"
                variants={skillItemVariants}
                whileHover={{ scale: 1.07, boxShadow: '0px 0px 16px rgba(168, 85, 247, 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl text-purple-400">{skill.icon}</div>
                <span className="text-lg font-medium text-center">{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
    </div>
  );
}