// src/components/Testimonial.jsx
const Testimonial = () => {
    return (
        <section className="py-24 px-10 md:px-20 bg-dark-bg">
            <h2 className="text-sm font-bold text-orange-500 tracking-[0.3em] uppercase mb-16">Testimonials</h2>

            <div className="grid md:grid-cols-2 gap-16">
                {/* Card 1 */}
                <div className="border-l-4 border-orange-500 pl-8">
                    <span className="text-6xl text-orange-600/50 block mb-4">"</span>
                    <p className="text-2xl font-light text-white mb-6">
                        Working with Ayush was a great experience. His deep learning models for Alzheimer's classification showed high precision.
                    </p>
                    <p className="text-orange-500 font-bold tracking-widest">DR. ARUP SARKAR</p>
                    <p className="text-gray-500 text-sm">Assistant Professor, KIIT</p>
                </div>

                {/* Card 2 */}
                <div className="border-l-4 border-orange-500 pl-8">
                    <span className="text-6xl text-orange-600/50 block mb-4">"</span>
                    <p className="text-2xl font-light text-white mb-6">
                        His research on Reinforcement Learning based algorithmic trading was highly innovative and technically sound.
                    </p>
                    <p className="text-orange-500 font-bold tracking-widest">VISHAL MEENA</p>
                    <p className="text-gray-500 text-sm">Assistant Professor, KIIT</p>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;