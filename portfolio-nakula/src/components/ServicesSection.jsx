import { motion } from 'framer-motion'; // Import motion
import { services } from '../data/resumeData';

const ServicesSection = () => (
    <section className="py-20 px-10 md:px-20 bg-dark-bg text-white">
        <h2 className="text-4xl font-bold mb-10">WHAT I DO</h2>
        <div className="space-y-6">
            {services.map((service, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.2 }}
                    viewport={{ once: true }}
                    className="flex gap-6 py-6 border-t border-gray-800"
                >
                    <span className="text-accent-orange font-mono">0{idx + 1}</span>
                    <div>
                        <h3 className="text-2xl font-bold">{service.title}</h3>
                        <p className="text-gray-400 max-w-xl">{service.desc}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    </section>
);

export default ServicesSection;