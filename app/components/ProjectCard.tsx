import { motion, Variants } from 'framer-motion';

// 1. Define the props, including the 'variants' prop for animation
type Props = {
  title: string;
  desc: string;
  tech: string[];
  link?: string;
  variants: Variants;
}

export default function ProjectCard({ title, desc, tech, link, variants }: Props) {
  return (
    // 2. Wrap in motion.article, apply variants and a hover effect
    <motion.article 
      className="card" // 3. Use the 'card' class from globals.css
      variants={variants}
      whileHover={{ y: -5, boxShadow: '0px 10px 20px rgba(168, 85, 247, 0.3)' }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="flex items-start justify-between">
        {/* 4. Updated text colors */}
<h4 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
  {title}
</h4>
        {link && (
          <a 
            href={link} 
            target="_blank" 
            rel="noreferrer" 
            className="text-sm text-purple-400 font-medium whitespace-nowrap ml-4"
          >
            View Project
          </a>
        )}
      </div>
      <p className="mt-3 text-sm text-gray-400">{desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {/* 5. Updated tech tag styling */}
        {tech?.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full bg-gray-700 text-gray-300">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}