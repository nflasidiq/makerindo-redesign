import AboutSection from '../components/AboutSection.jsx'
import ArticlesSection from '../components/ArticlesSection.jsx'
import CareerSection from '../components/CareerSection.jsx'
import ContactSection from '../components/ContactSection.jsx'
import HeroSection from '../components/HeroSection.jsx'
import ProductsSection from '../components/ProductsSection.jsx'
import ProjectsSection from '../components/ProjectsSection.jsx'
import ServicesSection from '../components/ServicesSection.jsx'

function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ProductsSection />
      <ServicesSection />
      <CareerSection />
      {/* FAQ section */}
      <ArticlesSection />
      <ContactSection />
    </main>
  )
}

export default Home
