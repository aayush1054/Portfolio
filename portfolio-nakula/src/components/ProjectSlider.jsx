import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/resumeData'; // [cite: 1]

const ProjectSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef(null);

    // We want to show 3 projects at once on large screens, 1 on small
    const totalProjects = projects.length; // [cite: 1]
    const maxIndex = Math.max(0, totalProjects - 3);

    const nextSlide = () => {
        setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
    };

    return (
        <section id="projects" className="py-20 px-10 md:px-20 bg-dark-bg text-white overflow-hidden">
            <div className="flex justify-between items-center mb-12">
                <h2 className="text-5xl font-bold tracking-tighter">LATEST INSIGHTS</h2>
                <div className="flex gap-4">
                    <button
                        onClick={prevSlide}
                        disabled={currentIndex === 0}
                        className="p-4 border border-white/10 hover:border-orange-600 rounded-full transition-all disabled:opacity-20"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextSlide}
                        disabled={currentIndex === maxIndex}
                        className="p-4 border border-white/10 hover:border-orange-600 rounded-full transition-all disabled:opacity-20"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            <div className="relative w-full overflow-hidden">
                <motion.div
                    ref={containerRef}
                    animate={{ x: `-${currentIndex * 350}px` }} // Slides by exact card width
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="flex flex-row gap-6 w-full"
                >
                    {projects.map((p, i) => (
                        <div key={i} className="min-w-[350px] md:min-w-[400px]">
                            <ProjectCard project={p} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectSlider;