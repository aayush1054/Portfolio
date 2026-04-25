// src/components/ProjectCard.jsx
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="group bg-[#111] border border-white/10 p-4 rounded-3xl flex flex-col h-[520px] transition-all duration-300"
    >
        {/* Image Container */}
        <div className="w-full h-[280px] bg-[#1a1a1a] rounded-2xl mb-6 overflow-hidden flex items-center justify-center border border-white/5">
            <img
                src={`/${project.image}`}
                alt={project.title}
                className="w-full h-full object-cover"
            />
        </div>

        {/* Content Area */}
        <div className="px-2 flex flex-col flex-grow">
            <span className="text-[10px] tracking-[0.2em] text-orange-500 font-bold mb-3">{project.category}</span>
            <h3 className="text-xl font-bold mb-3 leading-tight">{project.title}</h3>
            <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-3">{project.description}</p>
            <div className="text-[10px] text-gray-600 font-mono uppercase">{project.date}</div>
        </div>
    </motion.div>
);

export default ProjectCard; 