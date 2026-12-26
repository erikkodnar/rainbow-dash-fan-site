import { Hero, About, Gallery, FunFacts, Footer } from './components'
import './styles.css'

export default function App() {
  return (
    <div className="app">
      <Hero />
      <About />
      <Gallery />
      <FunFacts />
      <Footer />
    </div>
  )
}
