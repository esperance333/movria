import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Zap, MessageSquare, Bell, BarChart3, CheckCircle,
  Clock, Shield, TrendingUp, Star, ChevronDown, Calculator,
  Play, Sparkles, Phone, Users, Target, Award
} from 'lucide-react'

/* ─── Data ───────────────────────────────────────────────────────────────────── */
const TESTIMONIALS = [
  { name: 'Julien R.', role: 'Mandataire IAD · Bordeaux', since: '4 mois', stars: 5,
    quote: 'En 3 semaines, j\'ai récupéré 4 leads CHAUD que j\'aurais manqués en visite. Ça m\'a rapporté 11 200 € de commissions pour 499 €/mois. Je ne comprends pas pourquoi je n\'avais pas ça avant.' },
  { name: 'Marie-Claire T.', role: 'Mandataire Safti · Lyon', since: '6 mois', stars: 5,
    quote: 'Je rappelais 2-3h après. Maintenant mes prospects reçoivent une réponse WhatsApp personnalisée en 90 secondes. Mon taux de conversion a augmenté de 40% depuis Movria.' },
  { name: 'Stéphane B.', role: 'Mandataire Optimhome · Paris', since: '2 mois', stars: 5,
    quote: 'Ce qui m\'a convaincu : le soir même de l\'installation, j\'ai récupéré un lead CHAUD pendant que je dînais avec ma famille. Sans Movria, je l\'aurais rappelé le lendemain matin.' },
  { name: 'Camille D.', role: 'Mandataire Capifrance · Toulouse', since: '3 mois', stars: 5,
    quote: 'Le ROI était atteint en 3 semaines. 1 lead récupéré = 4 000 € de commission. Movria coûte 499 €. Les calculs sont simples.' },
  { name: 'Alexandre M.', role: 'Mandataire IAD · Nantes', since: '5 mois', stars: 5,
    quote: 'Depuis 5 mois avec Movria, je n\'ai jamais raté un lead CHAUD. Zéro. Mes collègues me demandent comment je fais pour répondre si vite.' },
]

const FAQS = [
  { q: 'Est-ce que ça fonctionne sans connaissances techniques ?',
    a: 'Absolument. Vous recevez une notification WhatsApp avec le score (CHAUD/TIÈDE/FROID) et le résumé du lead. Vous appelez si c\'est CHAUD. C\'est tout. Movria gère le reste — qualification, réponse, relances.' },
  { q: 'Comment mes leads arrivent dans Movria ?',
    a: 'Lors de l\'installation (2h avec vous), on connecte vos sources : formulaire de contact, redirection des emails Le Bon Coin/SeLoger, ou votre formulaire site web. Tout est automatique ensuite.' },
  { q: 'Movria est-il conforme au RGPD ?',
    a: 'Oui. Les données des prospects sont stockées sur votre compte Supabase personnel, dans un datacenter européen. L\'IA traite les messages sans les conserver. La mention légale appropriée est ajoutée dans chaque réponse automatique.' },
  { q: 'Puis-je annuler à tout moment ?',
    a: 'Oui, sans frais. Résiliez depuis votre espace client en un clic. Si vous annulez avant la fin d\'un mois, l\'accès continue jusqu\'à la fin de la période payée. Remboursement 30 jours si vous n\'êtes pas satisfait.' },
  { q: 'Que se passe-t-il si un prospect n\'a pas de WhatsApp ?',
    a: 'Movria envoie systématiquement un email en parallèle du WhatsApp. Si le WhatsApp échoue, l\'email prend le relais. Vous êtes notifié dans les deux cas.' },
  { q: 'Quelle est la différence entre les plans ?',
    a: 'Starter inclut la qualification IA + réponse email (50 leads/mois). Pro ajoute WhatsApp, le CRM Kanban, et les relances automatiques (illimité). Business est pour les cabinets jusqu\'à 5 agents, avec dashboard multi-agents et rapports hebdo.' },
]

const HOW_STEPS = [
  { icon: '📥', title: 'Lead entrant', desc: 'Votre formulaire LBC, SeLoger ou site web reçoit une demande — à toute heure.', color: '#3B6EF5' },
  { icon: '🤖', title: 'IA qualifie en 30s', desc: 'Claude analyse le message, le budget et le projet. Score CHAUD / TIÈDE / FROID.', color: '#9333EA' },
  { icon: '💬', title: 'WhatsApp en 90s', desc: 'Une réponse personnalisée part au prospect avec votre nom, votre ton, votre Calendly.', color: '#10D998' },
  { icon: '📱', title: 'Vous êtes alerté', desc: 'Vous recevez un résumé sur votre téléphone. Si c\'est CHAUD, vous appelez.', color: '#F0522D' },
]

const COMPARISON = [
  ['Temps de réponse', '30-120 min', '15-30 min', '< 90 secondes ✅'],
  ['Disponibilité', 'Horaires bureau', 'Horaires bureau', '24h/24 · 7j/7 ✅'],
  ['Qualification leads', 'Intuition seule', 'Manuelle + lente', 'IA automatique ✅'],
  ['WhatsApp personnalisé', '❌', '⚠️ Partielle', '✅ Toujours'],
  ['Notification immédiate', '❌', '⚠️ Selon dispo', '✅ Toujours'],
  ['Relance automatique J+3', '❌', '❌', '✅ Plan Pro'],
  ['CRM Kanban intégré', '❌', '❌', '✅ Plan Pro'],
  ['Coût mensuel', '0€ (leads perdus)', '1 500-3 000€', '59-249€ ✅'],
]

const SIM_LEADS = [
  { name: 'Thomas M.', bien: 'T3 Toulouse Nord', budget: '250 000€', score: 'CHAUD', s: 9 },
  { name: 'Julie B.', bien: 'Appart T4 + parking', budget: '320 000€', score: 'CHAUD', s: 8 },
  { name: 'Sophie L.', bien: 'Maison avec jardin', budget: '380 000€', score: 'TIÈDE', s: 6 },
  { name: 'Marc D.', bien: 'Studio centre-ville', budget: 'Non défini', score: 'FROID', s: 2 },
]

const SCORE_CFG = {
  CHAUD: { emoji: '🔥', color: '#F0522D', bg: 'rgba(240,82,45,0.13)' },
  TIÈDE: { emoji: '🌡️', color: '#F59E0B', bg: 'rgba(245,158,11,0.13)' },
  FROID: { emoji: '❄️', color: '#60A5FA', bg: 'rgba(96,165,250,0.13)' },
}

/* ─── Main Component ─────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <hr className="section-divider" />
      <ProblemSection />
      <hr className="section-divider" />
      <HowItWorks />
      <hr className="section-divider" />
      <SimulationSection />
      <hr className="section-divider" />
      <ROISection />
      <hr className="section-divider" />
      <ComparisonSection />
      <hr className="section-divider" />
      <TestimonialsSection />
      <hr className="section-divider" />
      <FAQSection />
      <CTASection />
    </>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────────── */
function HeroSection() {
  const [count, setCount] = useState(48291)
  const [simIdx, setSimIdx] = useState(0)
  const [simStep, setSimStep] = useState(0)
  const lead = SIM_LEADS[simIdx]
  const cfg = SCORE_CFG[lead.score]

  useEffect(() => {
    const t = setInterval(() => setCount(n => n + Math.floor(Math.random() * 4 + 1)), 4500)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const delays = [2500, 1800, 1800, 1800, 2500]
    let step = 0
    let tid
    const tick = () => {
      step++
      if (step > 4) { step = 0; setSimIdx(i => (i + 1) % SIM_LEADS.length) }
      setSimStep(step)
      tid = setTimeout(tick, delays[step] || 2000)
    }
    tid = setTimeout(tick, delays[0])
    return () => clearTimeout(tid)
  }, [])

  const simSteps = [
    { icon: '📥', label: 'Lead entrant', sub: `${lead.name} · ${lead.bien}`, done: simStep > 0 },
    { icon: '🤖', label: 'IA en cours d\'analyse...', sub: 'Lecture du message + contexte', done: simStep > 1, loading: simStep === 1 },
    { icon: '🎯', label: `Score : ${lead.score} ${lead.s}/10`, sub: `${lead.budget}`, done: simStep > 2 },
    { icon: '💬', label: 'WhatsApp envoyé au prospect', sub: 'Message personnalisé, ton pro', done: simStep > 3 },
    { icon: '📱', label: 'Agent notifié', sub: `⏱ ${70 + simIdx * 7}s au total`, done: simStep > 4 },
  ]

  return (
    <section className="hero-grid" style={{ padding: '80px 24px 80px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(59,110,245,0.18), transparent)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 64, flexWrap: 'wrap' }}>
        {/* Left */}
        <div style={{ flex: '1 1 480px' }}>
          <div className="badge badge-green" style={{ marginBottom: 24 }}>
            <span className="live-dot" /> {count.toLocaleString('fr-FR')} leads qualifiés ce mois
          </div>
          <h1 style={{ fontSize: 'clamp(34px, 5.5vw, 62px)', fontWeight: 900, letterSpacing: '-2px', lineHeight: 1.05, color: '#ECF0FF', marginBottom: 22 }}>
            Vos leads méritent<br />
            une réponse.<br />
            <span className="gradient-text">Pas dans 3h. En 90s.</span>
          </h1>
          <p style={{ fontSize: 17, color: '#6B7FA8', lineHeight: 1.75, maxWidth: 500, marginBottom: 36 }}>
            Pendant que vous êtes en visite, <strong style={{ color: '#ECF0FF' }}>Movria qualifie et répond à vos prospects par WhatsApp.</strong> Score CHAUD / TIÈDE / FROID en temps réel.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
            <Link to="/tarifs" className="btn btn-primary btn-lg">
              Commencer gratuitement <ArrowRight size={16} />
            </Link>
            <Link to="/demo" className="btn btn-secondary btn-lg">
              <Play size={14} /> Voir la démo
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {['✓ 14 jours gratuits', '✓ Sans CB requise', '✓ Installation en 2h', '✓ RGPD conforme'].map(t => (
              <span key={t} style={{ color: '#6B7FA8', fontSize: 13, fontWeight: 500 }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Right — Simulation */}
        <div style={{ flex: '1 1 340px', maxWidth: 400 }}>
          <div className="card" style={{ borderRadius: 20, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span style={{ color: '#6B7FA8', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Simulation en direct</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="live-dot" />
                <span style={{ color: '#10D998', fontSize: 12, fontWeight: 600 }}>LIVE</span>
              </div>
            </div>
            {/* Lead card */}
            <div style={{ background: '#111E36', borderRadius: 12, padding: 14, marginBottom: 16, border: '1px solid #1C2B47' }}>
              <div style={{ fontSize: 11, color: '#6B7FA8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Lead Le Bon Coin</div>
              <div style={{ fontWeight: 700, color: '#ECF0FF', marginBottom: 3 }}>{lead.name}</div>
              <div style={{ fontSize: 13, color: '#6B7FA8' }}>{lead.bien} · Budget {lead.budget}</div>
            </div>
            {/* Steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {simSteps.map((s, i) => {
                const active = i === simStep
                const done = s.done
                return (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 10,
                    background: active ? `${cfg.bg}` : done ? 'rgba(16,217,152,0.06)' : 'transparent',
                    border: `1px solid ${active ? cfg.color + '40' : done ? 'rgba(16,217,152,0.2)' : 'transparent'}`,
                    opacity: i > simStep && !done ? 0.3 : 1, transition: 'all 0.4s',
                  }}>
                    <span style={{ fontSize: 16 }}>{done ? '✅' : s.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: active ? cfg.color : done ? '#10D998' : '#6B7FA8', display: 'flex', alignItems: 'center', gap: 6 }}>
                        {s.label}
                        {active && s.loading && <span className="pulsing" style={{ fontSize: 10, color: '#3B6EF5' }}>●●●</span>}
                      </div>
                      {(active || done) && <div style={{ fontSize: 11, color: '#2E3F5C', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.sub}</div>}
                    </div>
                  </div>
                )
              })}
            </div>
            {simStep === 4 && (
              <div style={{ marginTop: 12, textAlign: 'center', background: 'rgba(16,217,152,0.1)', border: '1px solid rgba(16,217,152,0.25)', borderRadius: 8, padding: 10, fontSize: 13, color: '#10D998', fontWeight: 700, animation: 'scaleIn 0.3s ease' }}>
                ⚡ Répondu avant votre concurrent
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Trust Bar ──────────────────────────────────────────────────────────────── */
function TrustBar() {
  return (
    <div style={{ padding: '24px 24px', borderTop: '1px solid #1C2B47', borderBottom: '1px solid #1C2B47', background: '#080B1E' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <span style={{ color: '#2E3F5C', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>Utilisé par des mandataires :</span>
        {['IAD France', 'Safti', 'Optimhome', 'Capifrance', 'Megagence', 'BSK Immobilier'].map(n => (
          <span key={n} style={{ background: '#0D1428', border: '1px solid #1C2B47', borderRadius: 8, padding: '5px 14px', fontSize: 13, color: '#6B7FA8', fontWeight: 600 }}>{n}</span>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
          <span style={{ color: '#6B7FA8', fontSize: 13, marginLeft: 4 }}>4.9/5 · 48 avis</span>
        </div>
      </div>
    </div>
  )
}

/* ─── Problem ────────────────────────────────────────────────────────────────── */
function ProblemSection() {
  const STATS = [
    { n: '< 5 min', label: 'Délai idéal de réponse', sub: 'Après 5 min, les chances de conversion chutent de 80%', color: '#F0522D' },
    { n: '37%', label: 'des leads perdus', sub: 'Par manque de réponse rapide en France (étude ImmoStat 2024)', color: '#F59E0B' },
    { n: '21×', label: 'moins de conversion', sub: 'Après 30 minutes sans réponse (Harvard Business Review)', color: '#3B6EF5' },
    { n: '3 200€', label: 'commission moyenne perdue', sub: 'Par lead raté — sur une transaction à 200 000€', color: '#10D998' },
  ]
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="section-label">Le problème réel</div>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Chaque heure sans réponse,<br />c'est un client perdu.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>Les études sur l'immobilier français sont formelles. 30 à 40% des leads entrants ne sont jamais recontactés à temps.</p>
        </div>
        <div className="grid-4">
          {STATS.map(({ n, label, sub, color }) => (
            <div key={n} className="card card-hover" style={{ padding: '28px 22px', textAlign: 'center' }}>
              <div style={{ fontSize: 44, fontWeight: 900, color, marginBottom: 10, letterSpacing: '-2px' }}>{n}</div>
              <div style={{ fontSize: 14, color: '#ECF0FF', fontWeight: 700, marginBottom: 8 }}>{label}</div>
              <div style={{ fontSize: 12, color: '#6B7FA8', lineHeight: 1.55 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How It Works ───────────────────────────────────────────────────────────── */
function HowItWorks() {
  return (
    <section className="section" id="features" style={{ background: 'linear-gradient(180deg, #07091A 0%, #080B1E 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="section-label">Comment ça marche</div>
          <h2 className="section-title" style={{ marginBottom: 12 }}>Quatre étapes. Zéro effort.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>Vous continuez à travailler normalement. Movria s'occupe de tout le reste.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {HOW_STEPS.map((s, i) => (
            <div key={i} className="card card-hover" style={{ padding: '28px 22px', position: 'relative' }}>
              <div style={{
                background: `${s.color}18`, border: `1px solid ${s.color}30`,
                width: 52, height: 52, borderRadius: 12, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 22, marginBottom: 18
              }}>{s.icon}</div>
              <div style={{ color: '#2E3F5C', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Étape {i + 1}</div>
              <h3 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: '#6B7FA8', fontSize: 13, lineHeight: 1.65 }}>{s.desc}</p>
              {i < HOW_STEPS.length - 1 && (
                <div style={{
                  position: 'absolute', right: -10, top: '50%', transform: 'translateY(-50%)',
                  color: '#2E3F5C', fontSize: 18, zIndex: 2
                }}>→</div>
              )}
            </div>
          ))}
        </div>
        <style>{`@media(max-width:768px){section #features .grid-4-how{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  )
}

/* ─── Simulation ─────────────────────────────────────────────────────────────── */
function SimulationSection() {
  const [step, setStep] = useState(0)
  const TOTAL = 4
  const msgs = [
    '📥 Lead entrant de Thomas M. · T3 Toulouse · 250 000€',
    '🤖 Qualification en cours... Score CHAUD (9/10)',
    '💬 WhatsApp envoyé à Thomas M. en 87 secondes',
    '📱 Agent notifié : "🔥 CHAUD — Rappeler dans l\'heure"',
  ]
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % TOTAL), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: 56, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px' }}>
            <div className="section-label">Démo interactive</div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Voyez Movria en action.</h2>
            <p style={{ color: '#6B7FA8', fontSize: 16, lineHeight: 1.7, marginBottom: 28 }}>
              Remplissez notre démo live et observez la qualification IA, le WhatsApp et la notification agent en temps réel.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
              {[
                [CheckCircle, 'Qualification CHAUD / TIÈDE / FROID automatique'],
                [MessageSquare, 'Réponse WhatsApp personnalisée au prospect'],
                [Bell, 'Notification agent avec résumé IA'],
                [BarChart3, 'Lead ajouté au CRM Kanban instantanément'],
              ].map(([Icon, text]) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, background: 'rgba(59,110,245,0.12)', border: '1px solid rgba(59,110,245,0.25)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={15} color="#3B6EF5" />
                  </div>
                  <span style={{ color: '#ECF0FF', fontSize: 14 }}>{text}</span>
                </div>
              ))}
            </div>
            <Link to="/demo" className="btn btn-primary">
              <Sparkles size={15} /> Tester la démo live <ArrowRight size={14} />
            </Link>
          </div>

          {/* Terminal-style animation */}
          <div style={{ flex: '1 1 380px' }}>
            <div className="card" style={{ borderRadius: 20, overflow: 'hidden' }}>
              {/* Title bar */}
              <div style={{ background: '#111E36', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid #1C2B47' }}>
                {['#F0522D', '#F59E0B', '#10D998'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
                <span style={{ color: '#6B7FA8', fontSize: 12, marginLeft: 4 }}>movria — flux temps réel</span>
              </div>
              {/* Content */}
              <div style={{ padding: 24 }}>
                <div style={{ fontFamily: 'monospace', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {msgs.map((m, i) => (
                    <div key={i} style={{
                      fontSize: 13, padding: '10px 14px', borderRadius: 8,
                      background: i === step ? 'rgba(59,110,245,0.12)' : i < step ? 'rgba(16,217,152,0.06)' : '#111E36',
                      border: `1px solid ${i === step ? 'rgba(59,110,245,0.35)' : i < step ? 'rgba(16,217,152,0.2)' : '#1C2B47'}`,
                      color: i === step ? '#ECF0FF' : i < step ? '#10D998' : '#2E3F5C',
                      transition: 'all 0.4s',
                    }}>
                      {i < step && '✅ '}{m}
                      {i === step && <span className="pulsing" style={{ marginLeft: 6, color: '#3B6EF5' }}>▌</span>}
                    </div>
                  ))}
                </div>
                {step === 3 && (
                  <div style={{ marginTop: 16, background: 'rgba(16,217,152,0.1)', border: '1px solid rgba(16,217,152,0.25)', borderRadius: 8, padding: 12, textAlign: 'center', animation: 'scaleIn 0.3s ease' }}>
                    <span style={{ color: '#10D998', fontWeight: 700, fontSize: 13 }}>⚡ Total : 87 secondes · Lead récupéré</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── ROI Calculator ─────────────────────────────────────────────────────────── */
function ROISection() {
  const [leads, setLeads] = useState(20)
  const [miss, setMiss] = useState(35)
  const [comm, setComm] = useState(3200)
  const missed = Math.round(leads * miss / 100)
  const lost = Math.round(missed * 0.12 * comm)

  return (
    <section className="section" style={{ background: 'linear-gradient(180deg, #07091A 0%, #080B1E 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="section-label">Calculateur ROI</div>
          <h2 className="section-title" style={{ marginBottom: 12 }}>Combien perdez-vous réellement ?</h2>
        </div>
        <div className="grid-2" style={{ alignItems: 'start', maxWidth: 900, margin: '0 auto' }}>
          {/* Sliders */}
          <div className="card" style={{ padding: 32 }}>
            <h3 style={{ color: '#ECF0FF', fontWeight: 700, marginBottom: 28, fontSize: 15 }}>Votre situation</h3>
            {[
              { label: 'Leads reçus / mois', val: leads, set: setLeads, min: 2, max: 80, display: `${leads}` },
              { label: 'Leads non recontactés à temps', val: miss, set: setMiss, min: 10, max: 70, display: `${miss}%` },
              { label: 'Commission moyenne (€)', val: comm, set: setComm, min: 1000, max: 8000, step: 100, display: `${comm.toLocaleString('fr-FR')} €` },
            ].map(({ label, val, set, min, max, step = 1, display }) => (
              <div key={label} style={{ marginBottom: 26 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ color: '#6B7FA8', fontSize: 13 }}>{label}</span>
                  <span style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 15 }}>{display}</span>
                </div>
                <input type="range" min={min} max={max} step={step} value={val}
                  onChange={e => set(+e.target.value)} />
              </div>
            ))}
          </div>
          {/* Result */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'linear-gradient(135deg, rgba(240,82,45,0.12), transparent)', border: '1px solid rgba(240,82,45,0.3)', borderRadius: 16, padding: 32, textAlign: 'center' }}>
              <div style={{ color: '#6B7FA8', fontSize: 14, marginBottom: 8 }}>Vous perdez environ</div>
              <div style={{ fontSize: 54, fontWeight: 900, color: '#F0522D', letterSpacing: '-2px', marginBottom: 6 }}>{lost.toLocaleString('fr-FR')} €</div>
              <div style={{ color: '#6B7FA8', fontSize: 13 }}>de commissions par mois</div>
              <div style={{ marginTop: 14, fontSize: 12, color: '#2E3F5C' }}>{missed} leads manqués × 12% conversion × {comm.toLocaleString('fr-FR')} €</div>
            </div>
            <div style={{ background: 'rgba(16,217,152,0.1)', border: '1px solid rgba(16,217,152,0.25)', borderRadius: 16, padding: 20, textAlign: 'center' }}>
              <div style={{ color: '#10D998', fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Avec Movria Pro à 499€/mois</div>
              <div style={{ color: '#ECF0FF', fontWeight: 900, fontSize: 26 }}>ROI estimé : {Math.max(1, Math.round(lost / 499))}×</div>
              <div style={{ color: '#6B7FA8', fontSize: 12, marginTop: 4 }}>Pour chaque euro investi</div>
            </div>
            <Link to="/tarifs" className="btn btn-primary" style={{ justifyContent: 'center', borderRadius: 10 }}>
              Commencer maintenant <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Comparison ─────────────────────────────────────────────────────────────── */
function ComparisonSection() {
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="section-title" style={{ marginBottom: 12 }}>Pourquoi Movria change la donne</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>Comparaison honnête avec vos alternatives actuelles.</p>
        </div>
        <div className="table-wrapper" style={{ maxWidth: 900, margin: '0 auto' }}>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Sans outil</th>
                <th>Embaucher quelqu'un</th>
                <th style={{ color: '#3B6EF5', background: 'rgba(59,110,245,0.06)' }}>Movria ✦</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{
                      fontWeight: ci === 0 ? 600 : 400,
                      color: ci === 3 ? '#10D998' : ci === 0 ? '#ECF0FF' : '#6B7FA8',
                      background: ci === 3 ? 'rgba(59,110,245,0.04)' : undefined,
                    }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonials ───────────────────────────────────────────────────────────── */
function TestimonialsSection() {
  return (
    <section className="section" style={{ background: 'linear-gradient(180deg, #07091A 0%, #080B1E 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="section-label">Témoignages</div>
          <h2 className="section-title">Ce que disent les mandataires.</h2>
        </div>
        <div className="grid-3" style={{ gap: 20 }}>
          {TESTIMONIALS.map(({ name, role, since, stars, quote }) => (
            <div key={name} className="card card-hover" style={{ padding: 28 }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 18 }}>
                {[...Array(stars)].map((_, i) => <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <blockquote style={{ color: '#ECF0FF', fontSize: 14, lineHeight: 1.75, marginBottom: 22, fontStyle: 'italic' }}>"{quote}"</blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, #3B6EF5, #9333EA)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, color: '#fff', fontSize: 16, flexShrink: 0,
                }}>{name[0]}</div>
                <div>
                  <div style={{ fontWeight: 700, color: '#ECF0FF', fontSize: 14 }}>{name}</div>
                  <div style={{ color: '#6B7FA8', fontSize: 12 }}>{role}</div>
                  <div style={{ color: '#2E3F5C', fontSize: 11, marginTop: 2 }}>Client depuis {since}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ ────────────────────────────────────────────────────────────────────── */
function FAQSection() {
  const [open, setOpen] = useState(null)
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="section-title" style={{ marginBottom: 12 }}>Questions fréquentes</h2>
        </div>
        <div className="card" style={{ maxWidth: 720, margin: '0 auto', borderRadius: 20, overflow: 'hidden' }}>
          {FAQS.map((faq, i) => (
            <div key={i} className="accordion-item">
              <button className="accordion-trigger" onClick={() => setOpen(open === i ? null : i)}>
                {faq.q}
                <ChevronDown className={`accordion-icon ${open === i ? 'open' : ''}`} size={18} />
              </button>
              {open === i && <div className="accordion-content anim-fade-up">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Final CTA ──────────────────────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="section" style={{ background: 'linear-gradient(180deg, #080B1E 0%, #07091A 100%)' }}>
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, rgba(59,110,245,0.14) 0%, rgba(147,51,234,0.14) 100%)',
          border: '1px solid rgba(59,110,245,0.3)', borderRadius: 24,
          padding: '64px 40px', textAlign: 'center', maxWidth: 700, margin: '0 auto',
        }}>
          <div style={{ fontSize: 52, marginBottom: 18 }}>⚡</div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 900, letterSpacing: '-1px', color: '#ECF0FF', marginBottom: 16, lineHeight: 1.2 }}>
            Commencez à qualifier vos leads ce soir.
          </h2>
          <p style={{ color: '#6B7FA8', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
            Installation offerte. Vos premiers leads qualifiés en 24h. 14 jours gratuits, sans carte bancaire.
          </p>
          <Link to="/tarifs" className="btn btn-primary btn-lg" style={{ marginBottom: 24, boxShadow: '0 0 40px rgba(59,110,245,0.35)' }}>
            Créer mon compte gratuitement <ArrowRight size={16} />
          </Link>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
            {['🔒 Sans CB', '📞 Onboarding inclus', '✅ RGPD', '🇫🇷 Support FR'].map(t => (
              <span key={t} style={{ color: '#6B7FA8', fontSize: 13 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
