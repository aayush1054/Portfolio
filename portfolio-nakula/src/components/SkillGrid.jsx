import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "../data/resumeData";

gsap.registerPlugin(ScrollTrigger);

const SkillGrid = () => {
    const container = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".skill-card", {
                opacity: 0,
                y: 50,
                stagger: 0.1,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                }
            });
        }, container);
        return () => ctx.revert();
    }, []);

    const handleMouseEnter = (e) => {
        gsap.to(e.currentTarget, { y: -10, duration: 0.3, ease: "power2.out" });
    };

    const handleMouseLeave = (e) => {
        gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: "power2.out" });
    };

    return (
        <section ref={container} className="py-24 px-10 md:px-20 bg-dark-bg text-white">
            <h2 className="text-5xl font-bold mb-16 tracking-tighter text-white">TECHNICAL SKILLSET</h2>

            <div className="grid md:grid-cols-3 gap-8">
                {skillCategories.map((cat, idx) => (
                    <div key={idx} className="skill-card bg-[#111] border border-white/10 p-8 rounded-3xl">
                        <h3 className="text-xl font-bold mb-8 text-orange-500">{cat.title}</h3>

                        <div className="grid grid-cols-2 gap-6">
                            {cat.skills.map((skill) => (
                                <div
                                    key={skill.name}
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                    className="flex flex-col items-center justify-center p-4 rounded-2xl bg-black/40 border border-white/5 cursor-pointer hover:bg-orange-500/10 transition-colors"
                                >
                                    {/* Using standard img tag with your custom icons */}
                                    <img
                                        src={skill.src}
                                        alt={skill.name}
                                        className="w-10 h-10 object-contain mb-2"
                                    />
                                    <span className="text-[10px] uppercase tracking-widest text-gray-400">{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SkillGrid;