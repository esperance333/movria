import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'

const LINKS = [
  { label: 'Fonctionnalités', href: '/#features' },
  { label: 'Tarifs', href: '/tarifs' },
  { label: 'Démo live', href: '/demo' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  const navStyle = {
    position: 'sticky', top: 0, zIndex: 200,
    background: scrolled ? 'rgba(7,9,26,0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(28,43,71,0.8)' : '1px solid transparent',
    transition: 'all 0.3s',
  }
  const innerStyle = {
    maxWidth: 1200, margin: '0 auto', padding: '0 24px',
    height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  }
  const logoStyle = { display: 'flex', alignItems: 'center', gap: 10 }
  const logoIconStyle = {
    width: 36, height: 36, borderRadius: 9,
    background: 'linear-gradient(135deg, #3B6EF5, #9333EA)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 0 16px rgba(59,110,245,0.35)',
    overflow: 'hidden', flexShrink: 0,
  }
  const logoTextStyle = { fontWeight: 900, fontSize: 19, letterSpacing: '-0.5px', color: '#ECF0FF' }

  function isActive(href) {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href.replace('#', ''))
  }

  return (
    <nav style={navStyle}>
      <div style={innerStyle}>
        {/* Logo */}
        <Link to="/" style={logoStyle}>
          <div style={logoIconStyle}>
            <img src="/logo.png" alt="Movria" width={36} height={36}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.parentNode.innerHTML = '<svg viewBox="0 0 36 36" width="22" height="22" fill="none"><path d="M4 28 L10 8 L18 20 L26 8 L32 28" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
              }}
            />
          </div>
          <span style={logoTextStyle}>movria</span>
        </Link>

        {/* Desktop links */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {LINKS.map(l => (
            <Link key={l.label} to={l.href} style={{
              padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: isActive(l.href) ? '#ECF0FF' : '#6B7FA8',
              background: isActive(l.href) ? 'rgba(59,110,245,0.1)' : 'transparent',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { if (!isActive(l.href)) e.currentTarget.style.color = '#ECF0FF' }}
            onMouseLeave={e => { if (!isActive(l.href)) e.currentTarget.style.color = '#6B7FA8' }}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/demo" className="btn btn-ghost" style={{ fontSize: 14, padding: '9px 16px' }}>
            Se connecter
          </Link>
          <Link to="/tarifs" className="btn btn-primary" style={{ fontSize: 14, padding: '10px 20px', borderRadius: 9 }}>
            <Zap size={14} />
            Essai gratuit 14j
          </Link>
        </div>

        {/* Mobile burger */}
        <button onClick={() => setOpen(o => !o)} style={{
          display: 'none', background: 'none', border: 'none', color: '#6B7FA8', padding: 8
        }} className="show-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(7,9,26,0.98)', borderTop: '1px solid #1C2B47',
          padding: 20, display: 'flex', flexDirection: 'column', gap: 4,
          animation: 'fadeInUp 0.2s ease',
        }}>
          {LINKS.map(l => (
            <Link key={l.label} to={l.href} style={{
              padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500,
              color: isActive(l.href) ? '#ECF0FF' : '#6B7FA8',
              background: isActive(l.href) ? 'rgba(59,110,245,0.1)' : 'transparent',
            }}>
              {l.label}
            </Link>
          ))}
          <div style={{ borderTop: '1px solid #1C2B47', marginTop: 12, paddingTop: 12 }}>
            <Link to="/tarifs" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', borderRadius: 9 }}>
              <Zap size={14} /> Essai gratuit 14 jours
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .show-mobile { display: flex !important; }
          .hide-mobile { display: none !important; }
        }
        .show-mobile { display: none; }
      `}</style>
    </nav>
  )
}
