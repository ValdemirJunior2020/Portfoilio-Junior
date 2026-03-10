import Hero from './components/Hero'
import ScrollArrow from './components/ScrollArrow'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Footer from './components/Footer'

function App() {
  return (
    <main className="bg-slate-900 min-h-screen font-sans selection:bg-emerald-500/30">
      <Hero />
      <ScrollArrow />
      <Skills />
      <Projects />
      <Experience />
      <Footer />
    </main>
  )
}

export default App
