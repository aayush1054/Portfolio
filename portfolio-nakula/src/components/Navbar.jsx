import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'PROJECTS', href: '#projects' },
        { name: 'SERVICES', href: '#services' },
        { name: 'CONTACT', href: '#contact' },
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 px-10 py-6 flex justify-between items-center bg-[#0a0a0a]/90 backdrop-blur-sm">
                {/* Logo/Name - Editorial Style */}
                <div className="font-bold text-lg tracking-widest text-white cursor-pointer hover:text-orange-600 transition-colors">
                    AYUSH NARAYAN SINGH
                </div>

                {/* Desktop Navigation - High-End Editorial look */}
                <div className="hidden md:flex gap-12 text-[11px] font-bold tracking-[0.2em] uppercase text-white/70">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="hover:text-white transition-all duration-300 relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Hamburger Icon */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(true)}>
                    <Menu size={24} />
                </button>
            </nav>

            {/* Slide-in Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-[#0a0a0a] z-[60] flex flex-col items-center justify-center gap-10"
                    >
                        <button className="absolute top-10 right-10 text-white" onClick={() => setIsOpen(false)}>
                            <X size={40} />
                        </button>
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-4xl font-bold tracking-widest hover:text-orange-600 transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;