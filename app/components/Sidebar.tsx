'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineBadgeCheck,
  HiOutlineMail
} from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

//const MotionLink = motion(Link);

type Item = {
  href: string;
  label: string;
  icon: React.ReactElement;
};

const navVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const linkVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function Sidebar({ current }: { current: string }) {
  const [open, setOpen] = useState(false);

  const items: Item[] = [
    { href: '/', label: 'Home', icon: <HiOutlineHome className="w-5 h-5" /> },
    { href: '/about', label: 'About', icon: <HiOutlineUser className="w-5 h-5" /> },
    { href: '/education', label: 'Education', icon: <HiOutlineAcademicCap className="w-5 h-5" /> },
    { href: '/projects', label: 'Projects', icon: <HiOutlineBriefcase className="w-5 h-5" /> },
    { href: '/certifications', label: 'Certifications', icon: <HiOutlineBadgeCheck className="w-5 h-5" /> },
    { href: '/contact', label: 'Contact', icon: <HiOutlineMail className="w-5 h-5" /> },
  ];

  const getLinkClassName = (href: string) => {
    return "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors " +
           (current === href 
             ? "bg-purple-600 text-white font-semibold" 
             : "text-gray-300 hover:bg-gray-700 hover:text-white"
           );
  };

  return (
    <>
      {/* Mobile Top Bar (Navbar) - This part is correct */}
      <div className="md:hidden p-4 flex items-center justify-between bg-gray-800 shadow-lg z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center font-bold text-white">LY</div>
          <div>
            <div className="font-semibold text-white">Lika Y Sangtam</div>
            <div className="text-xs text-gray-400">Mobile & Web Developer</div>
          </div>
        </div>
        <button 
          aria-label="Open menu" 
          onClick={() => setOpen(true)} 
          className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white"
        >
          ☰
        </button>
      </div>

      {/* --- Desktop Sidebar --- 
        All layout classes are back: p-6 w-64 fixed...
        The transparent background is from bg-gray-800/50 and backdrop-blur
      */}
      <aside 
        className={
          "hidden md:block w-64 fixed left-0 top-0 bottom-0 z-40 " +
          "p-6 w-64 " +
          "bg-gray-800/50 backdrop-blur-md " + // <-- Elegant transparent effect
          "border-r border-white/5" // <-- Subtle border
        }
      >
        <div className="mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center font-bold text-white">LY</div>
          <div className="mt-3">
            <div className="font-semibold text-white">Lika Y Sangtam</div>
            <div className="text-xs text-gray-400">Mobile & Web Developer</div>
          </div>
        </div>

        <motion.nav 
          className="flex flex-col gap-2"
          variants={navVariants}
          initial="hidden"
          animate="visible"
        >
          {items.map((i) => (
           <motion.div key={i.href} variants={linkVariants}>
              <Link
                href={i.href}
                className={getLinkClassName(i.href)}
              >
                {i.icon}
                <span>{i.label}</span>
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        <div className="mt-8 text-sm text-gray-400 space-y-3">
          <a 
            href="mailto:likasangtam@gmail.com" 
            className="flex items-center gap-2"
          >
            <HiOutlineMail className="w-5 h-5" />
            <span>Email</span>
          </a>
          <a 
            href="https://github.com/Zorojings" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2"
          >
            <FaGithub className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/jings-sangtam" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2"
          >
            <FaLinkedin className="w-5 h-5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </aside>

      {/* --- Mobile Sliding Sidebar ---
        Has all its layout classes and a solid dark background
      */}
      <div 
        className={
          "md:hidden fixed left-0 top-0 bottom-0 z-50 " +
          "p-6 w-64 " +
          "bg-black " + // <-- Solid black background
          "transition-transform duration-300 ease-in-out " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
      >
        <div className="flex justify-end mb-6">
          <button 
            aria-label="Close menu" 
            onClick={() => setOpen(false)} 
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              onClick={() => setOpen(false)}
              className={getLinkClassName(i.href)}
            >
              {i.icon}
              <span>{i.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Overlay */}
      {open && <div className="content-overlay md:hidden" onClick={() => setOpen(false)}></div>}
    </>
  );
}