import Nav from './components/Nav'
import Nav2 from './components/Nav2'
import Hero from './components/Hero'
import List from './components/List'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto w-full">
        <Nav />
        <Nav2 />
        <Hero />
        <List />
        <Footer />
      </div>
    </main>
  )
}
