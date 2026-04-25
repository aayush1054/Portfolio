// src/components/ProjectsSection.jsx
import { projects } from '../data/resumeData';
import ProjectCard from './ProjectCard'; // Import the new file

const ProjectsSection = () => (
    <section id="projects" className="py-20 px-10 md:px-20 bg-dark-bg text-white">
        <h2 className="text-5xl font-bold mb-12 tracking-tighter">LATEST INSIGHTS</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
                <ProjectCard key={i} project={p} />
            ))}
        </div>
    </section>
);

export default ProjectsSection;