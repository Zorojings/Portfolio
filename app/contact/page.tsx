"use client"; // Required for Framer Motion

import Sidebar from '../components/Sidebar';
import { motion, Variants } from 'framer-motion';
import { 
  HiOutlineMail, 
  HiOutlinePhone, 
  HiOutlineLocationMarker 
} from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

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
// --- End Framer Motion Variants ---

export default function Contact() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Sidebar current="/contact" />
      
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
            <motion.h2 
              className="text-4xl md:text-5xl font-extrabold mb-10 text-center" 
              variants={itemVariants}
            >
              Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Touch</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

              {/* Column 1: Contact Details */}
              <motion.div 
                className="space-y-6"
                variants={itemVariants}
              >
                <a 
                  href="mailto:likasangtam@gmail.com"
                  className="flex items-start gap-4 p-6 bg-gray-700 rounded-2xl shadow-lg 
                             hover:bg-gray-600 hover:scale-105 transition-all duration-300"
                >
                  <HiOutlineMail className="w-8 h-8 text-purple-400 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold">Email</h3>
                    <p className="text-gray-300">likasangtam@gmail.com</p>
                  </div>
                </a>
                <a 
                  href="tel:+919863440528"
                  className="flex items-start gap-4 p-6 bg-gray-700 rounded-2xl shadow-lg 
                             hover:bg-gray-600 hover:scale-105 transition-all duration-300"
                >
                  <HiOutlinePhone className="w-8 h-8 text-purple-400 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold">Phone</h3>
                    <p className="text-gray-300">+91 9863440528</p>
                  </div>
                </a>
                <div 
                  className="flex items-start gap-4 p-6 bg-gray-700 rounded-2xl shadow-lg"
                >
                  <HiOutlineLocationMarker className="w-8 h-8 text-purple-400 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold">Location</h3>
                    <p className="text-gray-300">Dimapur, Nagaland</p>
                  </div>
                </div>
              </motion.div>

              {/* Column 2: Social Links */}
              <motion.div 
                className="space-y-6"
                variants={itemVariants}
              >
                <h3 className="text-2xl font-semibold text-blue-400">Find me online</h3>
                
                <a 
                  href="https://github.com/Zorojings" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 p-6 bg-gray-700 rounded-2xl shadow-lg 
                             hover:bg-gray-600 hover:scale-105 transition-all duration-300"
                >
                  <FaGithub className="w-10 h-10 text-white" />
                  <div>
                    <h3 className="text-xl font-semibold">GitHub</h3>
                    <p className="text-gray-300">Zorojings</p>
                  </div>
                </a>
                <a 
                  href="https://www.linkedin.com/in/jings-sangtam-073538267/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 p-6 bg-gray-700 rounded-2xl shadow-lg 
                             hover:bg-gray-600 hover:scale-105 transition-all duration-300"
                >
                  <FaLinkedin className="w-10 h-10 text-blue-500" />
                  <div>
                    <h3 className="text-xl font-semibold">LinkedIn</h3>
                    <p className="text-gray-300">Jings Sangtam</p>
                  </div>
                </a>
              </motion.div>

            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}