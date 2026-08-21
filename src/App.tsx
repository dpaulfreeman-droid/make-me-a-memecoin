import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Tokenomics from './components/Tokenomics'
import HowToBuy from './components/HowToBuy'
import Roadmap from './components/Roadmap'
import MemeGallery from './components/MemeGallery'
import Community from './components/Community'
import Faq from './components/Faq'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Tokenomics />
        <HowToBuy />
        <Roadmap />
        <MemeGallery />
        <Community />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
