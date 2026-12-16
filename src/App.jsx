import { lazy, Suspense } from 'react'
import Landing from './pages/Landing/Landing.jsx'

// The temporary landing page stays live while the new site is built.
// Open /?new to see the new site. At launch, swap this so Home is the default.
const Home = lazy(() => import('./pages/Home/Home.jsx'))
const showNewSite = new URLSearchParams(window.location.search).has('new')

function App() {
  if (!showNewSite) return <Landing />
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  )
}

export default App
