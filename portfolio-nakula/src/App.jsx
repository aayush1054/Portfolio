import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSlider from './components/ProjectSlider';
import ServicesSection from './components/ServicesSection';
import Testimonial from './components/Testimonial';
import Contact from './components/Contact';
import SkillGrid from './components/SkillGrid';

function App() {
  return (
    <main className="bg-dark-bg min-h-screen text-white">
      <Navbar />
      <Hero />
      <ProjectSlider /> {/* Replace your old ProjectsSection with this */}
      <SkillGrid />
      <Testimonial />
      <ServicesSection />
      <Contact />
    </main>
  );
}

export default App;