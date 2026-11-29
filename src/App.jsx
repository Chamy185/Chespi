import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Lineas from './pages/Lineas'
import Medios from './pages/Medios'
import Deteccion from './pages/Deteccion'
import Correccion from './pages/Correccion'

const ROUTES = {
  inicio: Home,
  lineas: Lineas,
  medios: Medios,
  deteccion: Deteccion,
  correccion: Correccion,
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return ROUTES[hash] ? hash : 'inicio'
}

export default function App() {
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    const onChange = () => setRoute(currentRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  const Page = ROUTES[route] || Home

  return (
    <Layout route={route}>
      <Page />
    </Layout>
  )
}
