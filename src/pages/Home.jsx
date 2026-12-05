import AboutSection from '../components/AboutSection.jsx'
import AchievementsSection from '../components/AchievementsSection.jsx'
import ArticlesSection from '../components/ArticlesSection.jsx'
import ContactSection from '../components/ContactSection.jsx'
import HeroSection from '../components/HeroSection.jsx'
import JourneySection from '../components/JourneySection.jsx'
import ProductsSection from '../components/ProductsSection.jsx'
import ProjectsSection from '../components/ProjectsSection.jsx'
import ServicesSection from '../components/ServicesSection.jsx'
import StatisticsSection from '../components/StatisticsSection.jsx'
import TeamSection from '../components/TeamSection.jsx'

function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <JourneySection />
      <TeamSection />
      <AchievementsSection />
      <ServicesSection />
      <ProductsSection />
      <ProjectsSection />
      <StatisticsSection />
      <ArticlesSection />
      <ContactSection />
    </main>
  )
}

export default Home
