import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Activity, Bell, BarChart3, Settings, LogOut, Zap, Target, Clock, DollarSign, ArrowRight, RefreshCw } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const SCORE_CFG = {
  CHAUD: { emoji: '🔥', color: '#F0522D', bg: 'rgba(240,82,45,0.13)', border: 'rgba(240,82,45,0.3)' },
  TIÈDE: { emoji: '🌡️', color: '#F59E0B', bg: 'rgba(245,158,11,0.13)', border: 'rgba(245,158,11,0.3)' },
  FROID: { emoji: '❄️', color: '#60A5FA', bg: 'rgba(96,165,250,0.13)', border: 'rgba(96,165,250,0.3)' },
}
const INIT_LEADS = [
  { id: 1, name: 'Thomas M.', score: 'CHAUD', s: 9, bien: 'T3 Toulouse Nord', budget: '250 000€', time: 'Il y a 2 min', statut: 'nouveau' },
  { id: 2, name: 'Julie B.', score: 'CHAUD', s: 8, bien: 'Appart T4 + parking', budget: '320 000€', time: 'Il y a 11 min', statut: 'a_appeler' },
  { id: 3, name: 'Sophie L.', score: 'TIÈDE', s: 5, bien: 'Maison avec jardin', budget: '380 000€', time: 'Il y a 23 min', statut: 'rdv_prevu' },
  { id: 4, name: 'Marc D.', score: 'FROID', s: 2, bien: 'Studio centre-ville', budget: 'Non défini', time: 'Il y a 41 min', statut: 'nouveau' },
  { id: 5, name: 'Camille R.', score: 'CHAUD', s: 9, bien: 'Villa avec piscine', budget: '550 000€', time: 'Il y a 1h', statut: 'conclu' },
  { id: 6, name: 'Pierre V.', score: 'TIÈDE', s: 6, bien: 'Maison 4 pièces', budget: '290 000€', time: 'Il y a 2h', statut: 'en_cours' },
]
const CHART_DATA = [
  { j: 'Lun', v: 4 }, { j: 'Mar', v: 7 }, { j: 'Mer', v: 3 },
  { j: 'Jeu', v: 9 }, { j: 'Ven', v: 6 }, { j: 'Sam', v: 2 }, { j: 'Dim', v: 5 },
]
const NAMES = ['Ana R.', 'Eric B.', 'Léa T.', 'David M.', 'Isabelle P.', 'Romain C.']
const BIENS = ['T2 Bordeaux', 'Maison 5p Lyon', 'Studio Paris 11e', 'T4 Nantes', 'Villa Médoc', 'Appart T3 Toulouse']
const SCORES = [{ s: 'CHAUD', n: 9 }, { s: 'TIÈDE', n: 5 }, { s: 'CHAUD', n: 8 }, { s: 'FROID', n: 2 }]

const COLS = [
  { id: 'nouveau', label: '🆕 Nouveau', color: '#3B6EF5' },
  { id: 'a_appeler', label: '📞 À appeler', color: '#F59E0B' },
  { id: 'rdv_prevu', label: '📅 RDV prévu', color: '#9333EA' },
  { id: 'en_cours', label: '💼 En cours', color: '#06B6D4' },
  { id: 'conclu', label: '✅ Conclu', color: '#10D998' },
]

const NAV_ITEMS = [
  [Activity, 'Tableau de bord', true],
  [Bell, 'Leads entrants', false],
  [BarChart3, 'Analytiques', false],
  [Settings, 'Paramètres', false],
]

export default function Dashboard() {
  const [leads, setLeads] = useState(INIT_LEADS)
  const [newFlash, setNewFlash] = useState(false)
  const [dragId, setDragId] = useState(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const t = setInterval(() => {
      const r = Math.floor(Math.random() * NAMES.length)
      const sc = SCORES[Math.floor(Math.random() * SCORES.length)]
      const nl = { id: Date.now(), name: NAMES[r], score: sc.s, s: sc.n, bien: BIENS[r], budget: `${Math.floor(Math.random() * 350 + 150)} 000€`, time: 'À l\'instant', statut: 'nouveau' }
      setNewFlash(true)
      setLeads(prev => [nl, ...prev.slice(0, 9)])
      setTimeout(() => setNewFlash(false), 800)
    }, 7000)
    return () => clearInterval(t)
  }, [])

  function moveCard(id, newStatut) {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, statut: newStatut } : l))
  }
  const hot = leads.filter(l => l.score === 'CHAUD').length

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 68px)', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: '#0D1428', borderRight: '1px solid #1C2B47', padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0, overflowY: 'auto' }}>
        {NAV_ITEMS.map(([Icon, label, active]) => (
          <button key={label} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left',
            background: active ? 'rgba(59,110,245,0.15)' : 'transparent', color: active ? '#3B6EF5' : '#6B7FA8', fontSize: 14, fontWeight: active ? 600 : 400, position: 'relative',
          }}>
            <Icon size={16} />
            {label}
            {label === 'Leads entrants' && hot > 0 && (
              <span style={{ position: 'absolute', right: 12, background: '#F0522D', color: '#fff', fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 100 }}>{hot}</span>
            )}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, color: '#6B7FA8', fontSize: 14 }}>
          <LogOut size={16} /> Retour au site
        </Link>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: 'auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#ECF0FF', marginBottom: 4 }}>Tableau de bord</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10D998', fontSize: 13, fontWeight: 600 }}>
              <span className="live-dot" /> Système actif — surveillance en temps réel
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ background: 'rgba(59,110,245,0.1)', border: '1px solid rgba(59,110,245,0.3)', borderRadius: 8, padding: '7px 14px', fontSize: 12, color: '#3B6EF5', fontWeight: 600 }}>7 derniers jours</span>
            {newFlash && <span style={{ fontSize: 12, color: '#10D998', animation: 'fadeIn 0.3s ease' }}>⚡ Nouveau lead !</span>}
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { label: 'Leads qualifiés', value: leads.length, sub: '+3 depuis hier', color: '#3B6EF5', Icon: Target },
            { label: 'Leads CHAUD 🔥', value: hot, sub: 'Rappel dans l\'heure', color: '#F0522D', Icon: Zap },
            { label: 'Temps de réponse', value: '87s', sub: 'Moy. sur 7 jours', color: '#10D998', Icon: Clock },
            { label: 'Commission estimée', value: `${hot * 3200}€`, sub: 'Pipeline CHAUD', color: '#F59E0B', Icon: DollarSign },
          ].map(({ label, value, sub, color, Icon }) => (
            <div key={label} className="card" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ color: '#6B7FA8', fontSize: 13 }}>{label}</span>
                <div style={{ background: `${color}18`, borderRadius: 7, padding: 7 }}><Icon size={15} color={color} /></div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: '#ECF0FF', marginBottom: 4 }}>{value}</div>
              <div style={{ fontSize: 12, color: '#6B7FA8' }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Chart + Feed */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Chart */}
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Leads par jour</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={CHART_DATA} barSize={22}>
                <XAxis dataKey="j" tick={{ fill: '#6B7FA8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ background: '#111E36', border: '1px solid #1C2B47', borderRadius: 8, color: '#ECF0FF', fontSize: 12 }} />
                <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                  {CHART_DATA.map((_, i) => <Cell key={i} fill={i === 3 ? '#3B6EF5' : 'rgba(59,110,245,0.25)'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Distribution */}
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Distribution des scores</h3>
            {(['CHAUD', 'TIÈDE', 'FROID']).map(s => {
              const count = leads.filter(l => l.score === s).length
              const pct = Math.round((count / Math.max(1, leads.length)) * 100)
              const cfg = SCORE_CFG[s]
              return (
                <div key={s} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: cfg.color, fontWeight: 600 }}>{cfg.emoji} {s}</span>
                    <span style={{ fontSize: 13, color: '#6B7FA8' }}>{count} leads · {pct}%</span>
                  </div>
                  <div style={{ height: 6, background: '#1C2B47', borderRadius: 100, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: cfg.color, borderRadius: 100, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              )
            })}
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #1C2B47', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: '#6B7FA8' }}>Temps moy. de réponse</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#10D998' }}>87 secondes</span>
            </div>
          </div>
        </div>

        {/* Kanban */}
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 15 }}>CRM — Pipeline leads</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="live-dot" /><span style={{ color: '#10D998', fontSize: 12, fontWeight: 600 }}>LIVE</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
            {COLS.map(col => {
              const colLeads = leads.filter(l => (l.statut || 'nouveau') === col.id)
              return (
                <div key={col.id}
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => { const id = +e.dataTransfer.getData('leadId'); if (id) moveCard(id, col.id) }}
                  style={{ flex: '0 0 190px', background: '#111E36', border: `1px solid ${dragId ? col.color + '30' : '#1C2B47'}`, borderRadius: 12, padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#ECF0FF' }}>{col.label}</span>
                    <span style={{ background: col.color + '20', color: col.color, fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 100 }}>{colLeads.length}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7, minHeight: 60 }}>
                    {colLeads.map(lead => {
                      const cfg = SCORE_CFG[lead.score]
                      return (
                        <div key={lead.id} draggable
                          onDragStart={e => { e.dataTransfer.setData('leadId', lead.id); setDragId(lead.id) }}
                          onDragEnd={() => setDragId(null)}
                          onClick={() => setSelected(selected?.id === lead.id ? null : lead)}
                          style={{
                            background: '#0D1428', border: `1px solid ${selected?.id === lead.id ? cfg.color + '60' : '#1C2B47'}`,
                            borderLeft: `3px solid ${cfg.color}`, borderRadius: 8, padding: '9px 10px', cursor: 'grab',
                            animation: lead.id === leads[0].id && newFlash ? 'fadeInUp 0.3s ease' : 'none',
                          }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                            <span style={{ fontWeight: 700, fontSize: 12, color: '#ECF0FF' }}>{lead.name}</span>
                            <span style={{ fontSize: 10, fontWeight: 700, color: cfg.color }}>{lead.s}/10</span>
                          </div>
                          <div style={{ fontSize: 11, color: '#6B7FA8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.bien}</div>
                          <div style={{ fontSize: 10, color: '#2E3F5C', marginTop: 3 }}>{lead.time}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Selected lead detail */}
        {selected && (
          <div className="card anim-fade-up" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ color: '#ECF0FF', fontWeight: 700, fontSize: 16 }}>Fiche — {selected.name}</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#6B7FA8', cursor: 'pointer', fontSize: 20 }}>×</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ background: SCORE_CFG[selected.score].bg, border: `1px solid ${SCORE_CFG[selected.score].border}`, borderRadius: 10, padding: 14, marginBottom: 14 }}>
                  <div style={{ color: SCORE_CFG[selected.score].color, fontWeight: 800, fontSize: 18 }}>{SCORE_CFG[selected.score].emoji} {selected.score} · {selected.s}/10</div>
                </div>
                {[['Bien recherché', selected.bien], ['Budget', selected.budget], ['Reçu', selected.time]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', gap: 12, padding: '7px 0', borderBottom: '1px solid #1C2B47' }}>
                    <span style={{ color: '#2E3F5C', fontSize: 13, width: 110 }}>{k}</span>
                    <span style={{ color: '#ECF0FF', fontSize: 13 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#6B7FA8', textTransform: 'uppercase', marginBottom: 8 }}>Changer le statut</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {COLS.map(c => (
                    <button key={c.id} onClick={() => { moveCard(selected.id, c.id); setSelected({ ...selected, statut: c.id }) }}
                      style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${selected.statut === c.id ? c.color : '#1C2B47'}`, background: selected.statut === c.id ? `${c.color}15` : 'transparent', color: selected.statut === c.id ? c.color : '#6B7FA8', fontSize: 12, cursor: 'pointer' }}>
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA Demo Banner */}
        <div style={{ background: 'linear-gradient(135deg, rgba(59,110,245,0.12), rgba(147,51,234,0.12))', border: '1px solid rgba(59,110,245,0.25)', borderRadius: 16, padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontWeight: 700, color: '#ECF0FF', fontSize: 16, marginBottom: 4 }}>
              🎯 Ceci est une démo. Movria en production, c'est encore mieux.
            </div>
            <div style={{ color: '#6B7FA8', fontSize: 14 }}>Données réelles, leads réels, notifications WhatsApp réelles.</div>
          </div>
          <Link to="/tarifs" className="btn btn-primary" style={{ borderRadius: 10, whiteSpace: 'nowrap' }}>
            <Zap size={14} /> Démarrer pour de vrai <ArrowRight size={14} />
          </Link>
        </div>
      </main>
    </div>
  )
}
