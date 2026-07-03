import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Dashboard from './pages/Dashboard'
import CGV from './pages/CGV'
import Privacy from './pages/Privacy'
import Mentions from './pages/Mentions'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tarifs" element={<Pricing />} />
        <Route path="/demo" element={<Dashboard />} />
        <Route path="/cgv" element={<CGV />} />
        <Route path="/confidentialite" element={<Privacy />} />
        <Route path="/mentions-legales" element={<Mentions />} />
      </Routes>
      <Footer />
      <CookieBanner />
    </BrowserRouter>
  )
}
