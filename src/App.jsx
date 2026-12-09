import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Interests from './components/Interests'
import Contributions from './components/Contributions'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useGitHubData } from './hooks/useGitHubData'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { dark, toggle } = useTheme()
  const { data, status } = useGitHubData()

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar dark={dark} onToggleTheme={toggle} />

      <main>
        <Hero user={data.user} starredCount={data.starred.length} status={status} />
        <About user={data.user} starredCount={data.starred.length} />
        <Projects repos={data.repos} />
        <Interests starred={data.starred} />
        <Contributions contributions={data.contributions} />
        <Contact />
      </main>

      <Footer fetchedAt={data.fetchedAt} status={status} />
    </div>
  )
}
