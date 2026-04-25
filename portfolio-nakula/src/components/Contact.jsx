// src/components/Contact.jsx
const Contact = () => {
    return (
        <section id="contact" className="py-24 px-10 md:px-20 bg-[#0d0d0d] border-t border-white/5">
            <div className="max-w-4xl">
                {/* Gradient Header */}
                <h2 className="text-7xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-white to-orange-600">
                    LET'S TALK
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <p className="text-gray-400 mb-8">Available for new opportunities and collaborations.</p>
                        <a
                            href="mailto:aayushh1054@gmail.com"
                            className="text-3xl font-bold hover:text-orange-500 transition-colors duration-300 underline decoration-orange-600 decoration-2 underline-offset-8"
                        >
                            aayushh1054@gmail.com
                        </a>
                    </div>

                    <div className="flex flex-col gap-4 text-sm font-bold tracking-[0.2em] uppercase">
                        <a href="#" className="hover:text-orange-500 transition-colors">Linkedin</a>
                        <a href="#" className="hover:text-orange-500 transition-colors">Github</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;