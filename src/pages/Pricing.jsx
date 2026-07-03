import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Zap, Star, ChevronDown, Shield, RefreshCw, Phone } from 'lucide-react'

const PLANS = [
  {
    name: 'Starter', emoji: '🌱', monthly: 59, annual: 49,
    setup: 1500, desc: 'Pour tester et valider.',
    features: [
      '1 mandataire · 50 leads/mois',
      'Qualification IA CHAUD/TIÈDE/FROID',
      'Réponse email automatique personnalisée',
      'Notification agent par email',
      'Google Sheets de suivi',
      'Tableau de bord basique',
      'Support email 48h',
    ],
    cta: 'Commencer en Starter', highlight: false,
  },
  {
    name: 'Pro', emoji: '🚀', monthly: 129, annual: 107,
    setup: 2000, desc: 'Le choix des mandataires actifs.', badge: '⭐ Plus populaire',
    features: [
      '1 mandataire · Leads illimités',
      'Tout Starter inclus',
      '💬 WhatsApp First (prospect + agent)',
      'CRM Kanban intégré',
      'Relance automatique J+3 et J+7',
      'Score de conversion par source',
      'Dashboard analytics complet',
      'Support prioritaire 24h',
    ],
    cta: 'Commencer en Pro', highlight: true,
  },
  {
    name: 'Business', emoji: '🏆', monthly: 249, annual: 207,
    setup: 3000, desc: 'Pour les cabinets et groupements.',
    features: [
      "Jusqu'à 5 mandataires",
      'Tout Pro inclus',
      'Dashboard multi-agents',
      'Rapports PDF hebdomadaires auto',
      'Intégration CRM (Netty, Apimo) — roadmap',
      'Onboarding dédié en appel',
      'Support téléphonique',
      'SLA 99.9% garanti',
    ],
    cta: 'Commencer en Business', highlight: false,
  },
]

const FAQ_PRICING = [
  { q: "Le setup est-il obligatoire ?", a: "Oui. Les frais de setup (1 500 à 3 000€ selon le plan) couvrent l'installation complète du système en 2h avec vous, la configuration personnalisée selon votre profil, la connexion de vos sources de leads, et la formation d'utilisation. C'est un investissement unique, pas un abonnement." },
  { q: "Puis-je changer de plan après inscription ?", a: "Oui, à tout moment. Si vous montez en gamme, la différence est calculée au prorata. Si vous descendez, le changement prend effet au prochain renouvellement." },
  { q: "Qu'est-ce qui se passe après les 14 jours gratuits ?", a: "Votre accès se poursuit automatiquement sur le plan choisi. Nous vous prévenons 3 jours avant par email. Aucune CB n'est requise pour l'essai — vous la renseignez seulement si vous décidez de continuer." },
  { q: "La garantie satisfait ou remboursé s'applique comment ?", a: "Si dans les 30 premiers jours vous estimez que Movria n'a pas récupéré l'équivalent d'au moins un mois d'abonnement en leads qualifiés, nous vous remboursons le premier mois. Aucune question posée." },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const [faqOpen, setFaqOpen] = useState(null)

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ textAlign: 'center', padding: '72px 24px 56px', background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(59,110,245,0.18), transparent)' }}>
        <div className="badge badge-blue" style={{ marginBottom: 20 }}>
          <Zap size={12} /> Tarifs simples, valeur maximale
        </div>
        <h1 className="section-title" style={{ marginBottom: 14 }}>
          Un investissement rentable<br /><span className="gradient-text">dès le premier lead.</span>
        </h1>
        <p className="section-sub" style={{ margin: '0 auto 32px' }}>
          1 seul lead récupéré grâce à Movria = 2 000 à 5 000 € de commission.
          Movria coûte 129 €/mois. Le calcul est simple.
        </p>
        {/* Toggle */}
        <div style={{ display: 'inline-flex', background: '#0D1428', border: '1px solid #1C2B47', borderRadius: 100, padding: 4 }}>
          {[{ val: false, label: 'Mensuel' }, { val: true, label: 'Annuel' }].map(({ val, label }) => (
            <button key={label} onClick={() => setAnnual(val)} style={{
              padding: '9px 22px', borderRadius: 100, border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
              background: annual === val ? 'linear-gradient(135deg, #3B6EF5, #9333EA)' : 'transparent',
              color: annual === val ? '#fff' : '#6B7FA8',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              {label}
              {val && <span style={{ background: '#10D998', color: '#07091A', fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 6 }}>−2 mois</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {PLANS.map(({ name, emoji, monthly, annual: ann, setup, desc, badge, features, cta, highlight }) => {
            const price = annual ? ann : monthly
            return (
              <div key={name} style={{
                background: highlight ? 'linear-gradient(180deg, rgba(59,110,245,0.1) 0%, #0D1428 35%)' : '#0D1428',
                border: `1px solid ${highlight ? 'rgba(59,110,245,0.45)' : '#1C2B47'}`,
                borderRadius: 20, padding: 28, display: 'flex', flexDirection: 'column',
                position: 'relative', transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                {badge && (
                  <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #3B6EF5, #9333EA)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 14px', borderRadius: 100, whiteSpace: 'nowrap' }}>{badge}</div>
                )}
                <div style={{ fontSize: 28, marginBottom: 10 }}>{emoji}</div>
                <div style={{ fontWeight: 800, fontSize: 20, color: '#ECF0FF', marginBottom: 4 }}>{name}</div>
                <div style={{ color: '#6B7FA8', fontSize: 13, marginBottom: 22 }}>{desc}</div>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: 46, fontWeight: 900, color: '#ECF0FF', letterSpacing: '-2px' }}>{price}€</span>
                  <span style={{ color: '#6B7FA8', fontSize: 14 }}>/mois</span>
                </div>
                {annual && <div style={{ color: '#10D998', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Soit {monthly * 10}€/an · 2 mois offerts</div>}
                <div style={{ color: '#6B7FA8', fontSize: 13, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #1C2B47' }}>
                  + Setup {setup.toLocaleString('fr-FR')}€ <span style={{ color: '#2E3F5C' }}>(une fois)</span>
                </div>
                <div style={{ flex: 1, marginBottom: 24 }}>
                  {features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '7px 0', borderBottom: '1px solid rgba(28,43,71,0.5)' }}>
                      <Check size={14} color="#10D998" style={{ flexShrink: 0, marginTop: 1 }} />
                      <span style={{ color: '#ECF0FF', fontSize: 13, lineHeight: 1.5 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="mailto:contact@movria.fr" className={`btn ${highlight ? 'btn-primary' : 'btn-secondary'}`} style={{ justifyContent: 'center', borderRadius: 10 }}>
                  {cta} <ArrowRight size={14} />
                </Link>
              </div>
            )
          })}
        </div>
      </div>

      {/* Guarantees */}
      <div style={{ maxWidth: 900, margin: '0 auto 64px', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {[
            [Shield, 'Satisfait ou remboursé', '30 jours, sans question'],
            [RefreshCw, 'Sans engagement', 'Résiliez à tout moment'],
            [Phone, 'Onboarding inclus', 'Installation en 2h avec vous'],
          ].map(([Icon, title, sub]) => (
            <div key={title} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 44, height: 44, background: 'rgba(59,110,245,0.1)', border: '1px solid rgba(59,110,245,0.25)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={18} color="#3B6EF5" />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#ECF0FF', fontSize: 14 }}>{title}</div>
                <div style={{ color: '#6B7FA8', fontSize: 13 }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#ECF0FF', textAlign: 'center', marginBottom: 32, letterSpacing: '-0.5px' }}>Questions sur les tarifs</h2>
        <div className="card" style={{ borderRadius: 18, overflow: 'hidden' }}>
          {FAQ_PRICING.map((f, i) => (
            <div key={i} className="accordion-item">
              <button className="accordion-trigger" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                {f.q}
                <ChevronDown className={`accordion-icon ${faqOpen === i ? 'open' : ''}`} size={18} />
              </button>
              {faqOpen === i && <div className="accordion-content anim-fade-up">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div style={{ maxWidth: 900, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#F59E0B" color="#F59E0B" />)}
          <span style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 18 }}>4.9/5</span>
          <span style={{ color: '#6B7FA8', fontSize: 14 }}>· 48 avis vérifiés</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { name: 'Julien R.', note: '"ROI atteint en 3 semaines. 11 000€ de commissions récupérées."' },
            { name: 'Marie-Claire T.', note: '"Taux de conversion +40% depuis l\'installation."' },
            { name: 'Stéphane B.', note: '"Premier lead récupéré le soir même de l\'installation."' },
          ].map(({ name, note }) => (
            <div key={name} className="card" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p style={{ color: '#6B7FA8', fontSize: 13, lineHeight: 1.6, marginBottom: 12, fontStyle: 'italic' }}>{note}</p>
              <span style={{ color: '#3B6EF5', fontSize: 12, fontWeight: 600 }}>{name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .pricing-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
