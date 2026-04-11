import Sidebar from "./components/Sidebar"
import Contact from "./sections/Contact"
import ExperienceSection from "./sections/ExperienceSection"
import FeatureCards from "./sections/FeatureCards"
import Footer from "./sections/Footer"
import Hero from "./sections/Hero"
import LogoSection from "./sections/LogoSection"
import ShowCase from "./sections/ShowCase"
import TechStack from "./sections/TechStack"
import Testimonials from "./sections/Testimonials"

const App = () => {
  return (
    <div className="flex min-h-screen bg-[var(--color-void)]">
      <Sidebar />
      <main className="flex-1 lg:ml-[240px] ml-0 flex flex-col min-w-0 overflow-hidden">
        <Hero/>
        <ShowCase/>
        <LogoSection/>
        <FeatureCards/>
        <ExperienceSection/>
        <TechStack/>
        <Testimonials/>
        <Contact/>
        <Footer/>
      </main>
    </div>
  )
}

export default App