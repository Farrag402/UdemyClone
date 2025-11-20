import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import FeaturedSkills from './components/FeaturedSkills/FeaturedSkills'
import SkillsSection from './components/SkillsSection/SkillsSection'
import PersonalPlan from './components/PersonalPlan/PersonalPlan'
import TrustedBy from './components/TrustedBy/TrustedBy'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <FeaturedSkills />
      <PersonalPlan />
       <SkillsSection />
      <TrustedBy />
    </div>
  )
}

export default App
