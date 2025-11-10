"use client"; // Required for Framer Motion

import Sidebar from '../components/Sidebar';
import { motion, Variants } from 'framer-motion';
import { 
  HiOutlineMail, 
  HiOutlinePhone, 
  HiOutlineLocationMarker, 
  HiOutlineAcademicCap, 
  HiOutlineBriefcase,
} from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';

// Define Framer Motion variants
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

export default function About() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Sidebar current="/about" />
      
      {/* --- FIX IS HERE --- */}
      <main className="md:ml-64 md:w-[calc(100%-16rem)] w-full overflow-x-hidden">
        <section className="container py-16 px-4 md:py-24">
          
          {/* --- FIX IS HERE: Cleaned up card classes --- */}
          <motion.div
            className="card" 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

              {/* Column 1: About Me Text */}
              <div className="lg:col-span-2">
                <motion.h2 
                  className="text-4xl md:text-5xl font-extrabold mb-6" 
                  variants={itemVariants}
                >
                  About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Me</span>
                </motion.h2>
                <motion.p 
                  className="text-lg text-gray-300 leading-relaxed" 
                  variants={itemVariants}
                >
                  I am a passionate developer who enjoys building real products — from mobile apps using React Native to IoT and embedded systems. I focus on clean UX, secure backends, and robust engineering. I combine a professional approach with a friendly, collaborative mindset.
                </motion.p>
              </div>

              {/* Column 2: Details */}
              <motion.div className="space-y-8" variants={itemVariants}>
                
                {/* Contact Block */}
                <div>
                  <h3 className="text-2xl font-semibold text-purple-400 mb-4">Contact</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-3">
                      <HiOutlineMail className="w-6 h-6 text-purple-400" />
                      <a 
                        href="mailto:likasangtam@gmail.com" 
                        className="hover:text-purple-300" // Removed redundant transition
                      >
                        likasangtam@gmail.com
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <HiOutlinePhone className="w-6 h-6 text-purple-400" />
                      <span>+91 9863440528</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <HiOutlineLocationMarker className="w-6 h-6 text-purple-400" />
                      <span>Dimapur, Nagaland</span>
                    </li>
                    
                    <li className="flex items-center gap-3">
                      <FaLinkedin className="w-6 h-6 text-purple-400" />
                      <a 
                        href="https://www.linkedin.com/in/jings-sangtam-073538267/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-purple-300" // Removed redundant transition
                      >
                        Jings Sangtam (LinkedIn)
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Currently Block */}
                <div>
                  <h3 className="text-2xl font-semibold text-blue-400 mb-4">Currently</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-3">
                      <HiOutlineAcademicCap className="w-6 h-6 text-blue-400" />
                      <span>MCA student at Lovely Professional University (2025-2027)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <HiOutlineBriefcase className="w-6 h-6 text-blue-400" />
                      <span>Open to internships and collaborative projects</span>
                    </li>
                  </ul>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}