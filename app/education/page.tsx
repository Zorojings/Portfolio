"use client"; // Required for Framer Motion

import Sidebar from '../components/Sidebar';
import { motion, Variants } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineLightningBolt } from 'react-icons/hi'; 

const educationData = [
  {
    degree: 'MCA (Master of Computer Applications)',
    years: '2025 - 2027',
    institution: 'Lovely Professional University, Punjab',
  },
  {
    degree: 'BCA (Bachelor of Computer Applications)',
    years: '2022 - 2025',
    institution: "St. Joseph's University, Chumukidima, Nagaland",
  },
  {
    degree: 'Intermediate School(Science)',
    years: '2020 - 2022',
    institution: 'Carmel Hr. Sec. School, Dimapur, Nagaland',
  }
];

const coursesData = [
  "Java", "Web Development", "Machine Learning with Python", "React.js", "PHP"
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export default function Education() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Sidebar current="/education" />
      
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
              className="text-4xl md:text-5xl font-extrabold mb-10" 
              variants={itemVariants}
            >
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Education</span>
            </motion.h2>

            <motion.ol 
              className="relative border-l border-gray-700"
              variants={containerVariants}
            >
              {educationData.map((item) => (
                <motion.li 
                  key={item.degree} 
                  className="mb-10 ml-8" 
                  variants={itemVariants}
                >
                  <span className="absolute flex items-center justify-center w-8 h-8 bg-purple-600 rounded-full -left-4 ring-8 ring-gray-800">
                    <HiOutlineAcademicCap className="w-5 h-5" />
                  </span>
                  
                  <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                  <time className="block mb-2 text-sm font-normal leading-none text-gray-400">{item.years}</time>
                  <p className="text-base font-normal text-gray-300">{item.institution}</p>
                </motion.li>
              ))}
            </motion.ol>
            
            <motion.div className="mt-12" variants={itemVariants}>
              <h3 className="text-2xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
                <HiOutlineLightningBolt />
                Relevant Courses
              </h3>
              <div className="flex flex-wrap gap-2">
                {coursesData.map((course) => (
                  <span 
                    key={course}
                    className="inline-block bg-gray-700 rounded-full px-4 py-2 text-sm font-medium text-gray-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </motion.div>

          </motion.div>
        </section>
      </main>
    </div>
  );
}