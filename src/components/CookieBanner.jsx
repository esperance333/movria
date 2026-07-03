import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Cookie, X, Check } from 'lucide-react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [detailed, setDetailed] = useState(false)
  const [prefs, setPrefs] = useState({ analytics: true, marketing: false })

  useEffect(() => {
    const consent = localStorage.getItem('movria_cookie_consent')
    if (!consent) setTimeout(() => setVisible(true), 1500)
  }, [])

  function accept(all = true) {
    const saved = all ? { essential: true, analytics: true, marketing: true } : { essential: true, ...prefs }
    localStorage.setItem('movria_cookie_consent', JSON.stringify(saved))
    setVisible(false)
  }

  function decline() {
    localStorage.setItem('movria_cookie_consent', JSON.stringify({ essential: true, analytics: false, marketing: false }))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <>
      <div style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        zIndex: 998, backdropFilter: 'blur(4px)',
        animation: 'fadeIn 0.3s ease'
      }} onClick={decline} />
      <div style={{
        position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
        zIndex: 999, width: '94%', maxWidth: 560,
        background: '#0D1428', border: '1px solid #1C2B47',
        borderRadius: 16, padding: 24, boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        animation: 'fadeInUp 0.4s ease',
      }}>
        <button onClick={decline} style={{
          position: 'absolute', top: 14, right: 14, background: 'none',
          border: 'none', color: '#6B7FA8', cursor: 'pointer', padding: 4
        }}><X size={18} /></button>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10, flexShrink: 0,
            background: 'rgba(59,110,245,0.15)', border: '1px solid rgba(59,110,245,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Cookie size={20} color="#3B6EF5" />
          </div>
          <div>
            <h3 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
              Vos préférences de cookies
            </h3>
            <p style={{ color: '#6B7FA8', fontSize: 13, lineHeight: 1.6 }}>
              Nous utilisons des cookies pour améliorer votre expérience et analyser notre trafic.{' '}
              <Link to="/confidentialite" style={{ color: '#3B6EF5' }}>En savoir plus.</Link>
            </p>
          </div>
        </div>

        {detailed && (
          <div style={{ background: '#111E36', borderRadius: 10, padding: 16, marginBottom: 16, animation: 'fadeInUp 0.2s ease' }}>
            {[
              { key: 'essential', label: 'Essentiels', desc: 'Nécessaires au fonctionnement du site.', forced: true },
              { key: 'analytics', label: 'Analytiques', desc: 'Nous aident à comprendre comment vous utilisez le site.' },
              { key: 'marketing', label: 'Marketing', desc: 'Permettent de personnaliser les publicités.' },
            ].map(({ key, label, desc, forced }) => (
              <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: key !== 'marketing' ? '1px solid #1C2B47' : 'none' }}>
                <div>
                  <p style={{ color: '#ECF0FF', fontWeight: 600, fontSize: 13 }}>{label}</p>
                  <p style={{ color: '#6B7FA8', fontSize: 12, marginTop: 2 }}>{desc}</p>
                </div>
                <button onClick={() => !forced && setPrefs(p => ({ ...p, [key]: !p[key] }))}
                  style={{
                    width: 40, height: 22, borderRadius: 11, border: 'none', cursor: forced ? 'default' : 'pointer',
                    background: (forced || prefs[key]) ? 'linear-gradient(135deg, #3B6EF5, #9333EA)' : '#1C2B47',
                    position: 'relative', flexShrink: 0, transition: 'background 0.2s', marginLeft: 16
                  }}>
                  <span style={{
                    position: 'absolute', top: 3, width: 16, height: 16, borderRadius: '50%', background: '#fff',
                    transition: 'left 0.2s', left: (forced || prefs[key]) ? 21 : 3
                  }} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button onClick={() => accept(true)} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', borderRadius: 9, fontSize: 14 }}>
            <Check size={14} /> Tout accepter
          </button>
          <button onClick={() => accept(false)} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', fontSize: 14 }}>
            Accepter la sélection
          </button>
          <button onClick={() => setDetailed(d => !d)} className="btn btn-ghost" style={{ fontSize: 13, flexShrink: 0 }}>
            {detailed ? 'Réduire' : 'Personnaliser'}
          </button>
        </div>
      </div>
    </>
  )
}
