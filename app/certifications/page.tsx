"use client"; 

import Sidebar from '../components/Sidebar';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const certificationsData = [
  {
    title: 'Introduction to Machine Learning',
    issuer: 'IIT Kharagpur',
    imageSrc: '/images/ITM-IITK.png',
  },
  {
    title: 'HackManthan 2025',
    issuer: 'Eventyee & Growbinar',
    imageSrc: '/images/Lika_Y_Sangtam.jpg',
  },
];

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Certifications() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    // Added dark theme
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Sidebar current="/certifications" />
      
      {/* --- FIX IS HERE --- */}
      <main className="md:ml-64 md:w-[calc(100%-16rem)] w-full overflow-x-hidden">
        <section className="container py-16 px-4 md:py-24">
          
          {/* --- FIX IS HERE: Cleaned up card classes --- */}
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-4xl md:text-5xl font-extrabold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Certifications</span>
              </h2>
            </div>

            <motion.ul
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={listVariants}
              initial="hidden"
              animate="visible"
            >
              {certificationsData.map((cert) => (
                <motion.li
                  key={cert.title}
                  // Using bg-gray-800 for an inner card effect
                  className="flex flex-col bg-gray-800 border border-gray-700 rounded-lg shadow-sm overflow-hidden"
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <motion.div
                    className="w-full h-48 md:h-56 relative cursor-pointer"
                    onClick={() => setSelectedImage(cert.imageSrc)}
                    layoutId={`image-${cert.title}`}
                  >
                    <Image
                      src={cert.imageSrc}
                      alt={`${cert.title} certificate thumbnail`}
                      layout="fill"
                      objectFit="contain" // Changed to contain
                    />
                  </motion.div>

                  <div className="p-4"> 
                    <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                    <p className="text-gray-400 muted">{cert.issuer}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>
      </main>

      {/* --- IMAGE MODAL --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative w-full max-w-4xl h-auto max-h-[90vh]"
              layoutId={`image-${certificationsData.find(c => c.imageSrc === selectedImage)?.title}`}
            >
              <Image
                src={selectedImage}
                alt="Enlarged certificate"
                layout="responsive"
                width={1600}
                height={900}
                objectFit="contain"
                className="rounded-lg"
              />
            </motion.div>
            <button 
              className="absolute top-4 right-4 text-white text-3xl"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}