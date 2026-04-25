import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react'; // Make sure to install: npm install lucide-react

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex flex-col justify-end p-10 md:p-20 bg-dark-bg text-white overflow-hidden">
            {/* Background Image / Mood Element */}
            <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay" />

            <div className="relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-8xl md:text-[12rem] font-bold tracking-tighter leading-[0.8]"
                >
                    AYUSH <br /> SINGH
                </motion.h1>

                <div className="flex flex-col md:flex-row md:items-end justify-between mt-10 gap-10">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-lg md:text-2xl text-gray-300 max-w-md"
                    >
                        We build brands, websites, and digital experiences with intention, clarity, and care.
                    </motion.p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 bg-transparent border border-orange-600 px-8 py-3 rounded-full text-orange-600 font-medium hover:bg-orange-600 hover:text-white transition-all duration-300"
                    >
                        START A PROJECT <ArrowUpRight size={18} />
                    </motion.button>
                </div>
            </div>
        </section>
    );
};

export default Hero;