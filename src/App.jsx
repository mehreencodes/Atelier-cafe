import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu/Menu'
import Experience from './components/Experience'
import Beans from './components/Beans'
import Reviews from './components/Reviews'
import VisitUs from './components/VisitUs'
import Footer from './components/Footer'
import StickyActions from './components/StickyActions'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-crema focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Menu />
        <Experience />
        <Beans />
        <Reviews />
        <VisitUs />
      </main>
      <Footer />
      <StickyActions />
    </>
  )
}