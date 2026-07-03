import { Link } from 'react-router-dom'
import { Zap, Linkedin, Twitter, Mail, MapPin } from 'lucide-react'

const COL = {
  Produit: [
    { label: 'Fonctionnalités', href: '/#features' },
    { label: 'Tarifs', href: '/tarifs' },
    { label: 'Démo live', href: '/demo' },
  ],
  Légal: [
    { label: 'CGV', href: '/cgv' },
    { label: 'Confidentialité', href: '/confidentialite' },
    { label: 'Mentions légales', href: '/mentions-legales' },
  ],
  Réseaux: [
    { label: 'Mandataires IAD', href: '/' },
    { label: 'Réseau Safti', href: '/' },
    { label: 'Optimhome', href: '/' },
    { label: 'Capifrance', href: '/' },
  ],
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #1C2B47', background: '#07091A' }}>
      {/* Top CTA band */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(59,110,245,0.1), rgba(147,51,234,0.1))',
        borderBottom: '1px solid #1C2B47', padding: '40px 24px', textAlign: 'center'
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <p style={{ fontSize: 22, fontWeight: 800, color: '#ECF0FF', marginBottom: 8, letterSpacing: '-0.5px' }}>
            Prêt à ne plus jamais rater un lead ?
          </p>
          <p style={{ color: '#6B7FA8', fontSize: 14, marginBottom: 24 }}>
            14 jours gratuits, sans carte bancaire. Installation en 2h.
          </p>
          <Link to="/tarifs" className="btn btn-primary" style={{ borderRadius: 10 }}>
            <Zap size={15} /> Commencer gratuitement
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, overflow: 'hidden',
                background: 'linear-gradient(135deg, #3B6EF5, #9333EA)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <img src="/logo.png" alt="Movria" width={32} height={32}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.currentTarget.style.display = 'none' }} />
              </div>
              <span style={{ fontWeight: 900, fontSize: 17, color: '#ECF0FF' }}>movria</span>
            </Link>
            <p style={{ color: '#6B7FA8', fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
              L'assistant IA qui répond à vos leads immobiliers en 90 secondes par WhatsApp.
              Zéro lead perdu pendant vos visites.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { Icon: Linkedin, href: 'https://linkedin.com' },
                { Icon: Twitter, href: 'https://twitter.com' },
                { Icon: Mail, href: 'mailto:contact@movria.fr' },
              ].map(({ Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" style={{
                  width: 36, height: 36, borderRadius: 8, background: '#0D1428',
                  border: '1px solid #1C2B47', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: '#6B7FA8', transition: 'all 0.2s'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#3B6EF5'; e.currentTarget.style.color = '#3B6EF5' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1C2B47'; e.currentTarget.style.color = '#6B7FA8' }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {Object.entries(COL).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 13, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(l => (
                  <li key={l.label}>
                    <Link to={l.href} style={{ color: '#6B7FA8', fontSize: 14, transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#ECF0FF'}
                      onMouseLeave={e => e.currentTarget.style.color = '#6B7FA8'}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid #1C2B47', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#2E3F5C', fontSize: 13 }}>
            © {new Date().getFullYear()} Movria. Tous droits réservés.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#2E3F5C', fontSize: 13 }}>
            <MapPin size={12} /> France 🇫🇷 · Fait avec ❤️ par des entrepreneurs
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:last-child > div:first-child > div {
            grid-template-columns: 1fr 1fr !important;
          }
          footer > div:last-child > div:first-child > div > div:first-child {
            grid-column: 1 / -1;
          }
        }
      `}</style>
    </footer>
  )
}
