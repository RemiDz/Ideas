import React, { useState, useEffect, useRef } from 'react'
import {
  Brain, Users, Mic, Radio, Pill, ChevronRight, Star, Clock, Music,
  FileText, Send, Play, Calendar, TrendingUp, TrendingDown, BarChart3,
  Heart, Volume2, Waves, Target, Zap, Shield, Download, Check, AlertTriangle,
  Lightbulb, User, Settings, Bell, ArrowRight, Headphones, Flame, Smile, Meh, Frown
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts'

/* ─────────────────────────────────────
   HOOKS
   ───────────────────────────────────── */

function useScrollReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function useCountUp(end, duration = 2000) {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let startTime = null
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setValue(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [started, end, duration])

  return { value, ref }
}

/* ─────────────────────────────────────
   SHARED COMPONENTS
   ───────────────────────────────────── */

function GlowOrb({ color, size, top, left, delay = 0 }) {
  return (
    <div
      className="absolute rounded-full opacity-20 blur-3xl animate-pulse-glow"
      style={{
        background: color,
        width: size,
        height: size,
        top,
        left,
        animationDelay: `${delay}s`,
      }}
    />
  )
}

function SectionWrapper({ children, id }) {
  const ref = useScrollReveal()
  return (
    <section
      id={id}
      ref={ref}
      className="section-animate relative w-full py-20 md:py-32 px-4 md:px-8 lg:px-16 overflow-hidden"
    >
      {children}
    </section>
  )
}

function PhoneMockup({ children, accent }) {
  return (
    <div className="relative mx-auto" style={{ maxWidth: 280 }}>
      <div
        className="rounded-[2.5rem] p-2 relative"
        style={{
          background: `linear-gradient(135deg, ${accent}33, ${accent}11)`,
          boxShadow: `0 0 40px ${accent}22, 0 25px 50px rgba(0,0,0,0.5)`,
        }}
      >
        <div className="bg-[#0d0d14] rounded-[2rem] overflow-hidden relative">
          {/* Notch */}
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-20 h-5 bg-black rounded-full" />
          </div>
          <div className="px-4 pb-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureList({ features, accent }) {
  return (
    <ul className="space-y-2 mt-4">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
          <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent }} />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  )
}

function RevenuePanel({ data, accent }) {
  return (
    <div
      className="mt-8 rounded-2xl p-6 border"
      style={{
        background: `linear-gradient(135deg, ${accent}08, transparent)`,
        borderColor: `${accent}22`,
      }}
    >
      <h4 className="font-outfit text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: accent }}>
        <BarChart3 className="w-5 h-5" /> Revenue Estimate
      </h4>

      {/* Pricing tiers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {data.tiers.map((tier, i) => (
          <div
            key={i}
            className="rounded-xl p-3 text-center border"
            style={{
              background: `${accent}08`,
              borderColor: `${accent}18`,
            }}
          >
            <div className="text-xs text-gray-400 uppercase tracking-wider">{tier.name}</div>
            <div className="text-lg font-bold font-outfit mt-1" style={{ color: accent }}>{tier.price}</div>
            <div className="text-xs text-gray-500 mt-1">{tier.desc}</div>
          </div>
        ))}
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-white/[0.03]">
          <div className="text-xs text-gray-500">Target Market</div>
          <div className="text-sm font-semibold text-white mt-1">{data.market}</div>
        </div>
        <div className="rounded-xl p-3 bg-white/[0.03]">
          <div className="text-xs text-gray-500">Year 1 Adoption</div>
          <div className="text-sm font-semibold text-white mt-1">{data.adoption}</div>
        </div>
        <div className="rounded-xl p-3" style={{ background: `${accent}12` }}>
          <div className="text-xs text-gray-500">Year 1 ARR</div>
          <div className="text-sm font-bold mt-1" style={{ color: accent }}>{data.year1}</div>
        </div>
        <div className="rounded-xl p-3" style={{ background: `${accent}12` }}>
          <div className="text-xs text-gray-500">Year 3 ARR</div>
          <div className="text-sm font-bold mt-1" style={{ color: accent }}>{data.year3}</div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────
   HERO SECTION
   ───────────────────────────────────── */

function HeroSection() {
  const ref = useScrollReveal()
  return (
    <section ref={ref} className="section-animate relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background orbs */}
      <GlowOrb color="#00e5ff" size="400px" top="-10%" left="10%" />
      <GlowOrb color="#b388ff" size="350px" top="20%" left="70%" delay={2} />
      <GlowOrb color="#69f0ae" size="300px" top="60%" left="30%" delay={4} />
      <GlowOrb color="#ffab00" size="250px" top="70%" left="80%" delay={1} />
      <GlowOrb color="#ff6b6b" size="280px" top="50%" left="-5%" delay={3} />

      {/* Animated wave lines */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[200%] h-px animate-wave"
            style={{
              top: `${20 + i * 15}%`,
              background: `linear-gradient(90deg, transparent, #00e5ff, #b388ff, #69f0ae, transparent)`,
              animationDuration: `${12 + i * 2}s`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] text-sm text-gray-400 mb-8 backdrop-blur-sm">
          <Waves className="w-4 h-4 text-cyan-accent" />
          Sound Therapy App Suite — 5 Concepts
        </div>

        <h1 className="font-outfit text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
          <span className="text-white">From </span>
          <span className="bg-gradient-to-r from-cyan-accent via-violet-accent to-rose-accent bg-clip-text text-transparent">
            Vibration
          </span>
          <br />
          <span className="text-white">to </span>
          <span className="bg-gradient-to-r from-green-accent via-amber-accent to-rose-accent bg-clip-text text-transparent">
            Validation
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-dm leading-relaxed">
          Five app concepts that could transform how sound healing practitioners work, track outcomes, and grow their practice. Interactive mockups, business cases, and revenue projections — all in one place.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          {[
            { label: 'Session Architect', color: '#00e5ff', icon: Brain },
            { label: 'Journey Tracker', color: '#69f0ae', icon: TrendingUp },
            { label: 'Room Tuner', color: '#ffab00', icon: Radio },
            { label: 'Harmonic Intake', color: '#b388ff', icon: Mic },
            { label: 'SoundRx', color: '#ff6b6b', icon: Pill },
          ].map((app, i) => (
            <a
              key={i}
              href={`#app-${i + 1}`}
              className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all duration-300 hover:scale-105"
              style={{
                borderColor: `${app.color}33`,
                background: `${app.color}0a`,
                color: app.color,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${app.color}20`
                e.currentTarget.style.boxShadow = `0 0 20px ${app.color}22`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${app.color}0a`
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <app.icon className="w-4 h-4" />
              {app.label}
            </a>
          ))}
        </div>

        <div className="mt-16 animate-bounce">
          <ChevronRight className="w-6 h-6 text-gray-600 mx-auto rotate-90" />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────
   APP 1: SESSION ARCHITECT
   ───────────────────────────────────── */

function SessionArchitectMockup() {
  const accent = '#00e5ff'
  const phases = [
    { name: 'Opening', time: '5 min', detail: 'Grounding with drone — 128Hz C note', icon: '🕯️', width: '11%' },
    { name: 'Phase 1', time: '10 min', detail: 'Crystal bowl sequence — F, C, G', icon: '🔮', width: '22%' },
    { name: 'Phase 2', time: '15 min', detail: 'Gong wash — building intensity', icon: '🥁', width: '33%' },
    { name: 'Integration', time: '10 min', detail: 'Gentle chimes, silence intervals', icon: '🎐', width: '22%' },
    { name: 'Closing', time: '5 min', detail: 'Humming invitation, soft bell', icon: '🔔', width: '12%' },
  ]

  const instruments = [
    { name: 'Crystal Bowls', icon: '🔮' },
    { name: 'Gong', icon: '🥁' },
    { name: 'Chimes', icon: '🎐' },
    { name: 'Drone', icon: '🎵' },
    { name: 'Bells', icon: '🔔' },
  ]

  const protocols = [
    { name: 'Deep Sleep Protocol', author: 'Sarah M.', rating: 4.8, uses: 342 },
    { name: 'Anxiety Release Flow', author: 'James T.', rating: 4.6, uses: 218 },
    { name: 'Heart Opening Ceremony', author: 'Luna K.', rating: 4.9, uses: 156 },
  ]

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d0d1a, #0a0a14)',
        borderColor: `${accent}22`,
        boxShadow: `0 0 60px ${accent}08`,
      }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: `${accent}15` }}>
        <Brain className="w-5 h-5" style={{ color: accent }} />
        <span className="font-outfit font-semibold text-sm text-white">Session Architect</span>
        <span className="text-xs text-gray-500 ml-auto">AI Protocol Builder</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Input area */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Client Intention</label>
          <div
            className="rounded-xl px-4 py-3 text-sm border flex items-center"
            style={{
              background: `${accent}06`,
              borderColor: `${accent}20`,
              color: '#e0e0e0',
            }}
          >
            <span className="text-gray-400">"Release grief stored in the chest"</span>
            <Zap className="w-4 h-4 ml-auto" style={{ color: accent }} />
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Generated Protocol — 45 min</span>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${accent}20`, color: accent }}>
              AI Generated
            </span>
          </div>
          <div className="flex gap-1 rounded-xl overflow-hidden">
            {phases.map((p, i) => (
              <div
                key={i}
                className="relative group cursor-pointer transition-all duration-300 hover:brightness-125"
                style={{
                  width: p.width,
                  background: `${accent}${15 + i * 8}`,
                  padding: '8px 4px',
                  minHeight: 60,
                }}
              >
                <div className="text-center">
                  <div className="text-lg">{p.icon}</div>
                  <div className="text-[10px] text-white/70 font-medium mt-1">{p.name}</div>
                  <div className="text-[9px] text-white/40">{p.time}</div>
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10"
                  style={{ background: '#1a1a2e', border: `1px solid ${accent}33`, color: '#e0e0e0' }}>
                  {p.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instruments sidebar */}
        <div className="flex gap-3">
          <div className="flex-1">
            <span className="text-xs text-gray-500 mb-2 block">Recommended Instruments</span>
            <div className="flex flex-wrap gap-2">
              {instruments.map((inst, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border"
                  style={{
                    background: `${accent}08`,
                    borderColor: `${accent}18`,
                    color: '#d0d0d0',
                  }}
                >
                  <span>{inst.icon}</span>
                  <span>{inst.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community Protocols */}
        <div>
          <span className="text-xs text-gray-500 mb-2 block">Community Protocols</span>
          <div className="grid grid-cols-3 gap-2">
            {protocols.map((p, i) => (
              <div
                key={i}
                className="rounded-xl p-2.5 border animate-float"
                style={{
                  background: `${accent}06`,
                  borderColor: `${accent}12`,
                  animationDelay: `${i * 1.5}s`,
                  animationDuration: `${5 + i}s`,
                }}
              >
                <div className="text-xs font-medium text-white/80">{p.name}</div>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[10px] text-amber-400">{p.rating}</span>
                </div>
                <div className="text-[10px] text-gray-500 mt-1">by {p.author}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function App1Section() {
  const accent = '#00e5ff'
  return (
    <SectionWrapper id="app-1">
      <GlowOrb color={accent} size="350px" top="10%" left="-5%" />
      <GlowOrb color={accent} size="250px" top="60%" left="85%" delay={2} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: `${accent}15`, color: accent }}>
            APP 1
          </span>
          <Brain className="w-5 h-5" style={{ color: accent }} />
        </div>
        <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white mb-2">
          Session Architect
        </h2>
        <p className="text-lg md:text-xl font-dm italic mb-10" style={{ color: accent }}>
          "Never wing a session again"
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Mockup */}
          <div className="animate-breathe">
            <SessionArchitectMockup />
          </div>

          {/* Info */}
          <div>
            <h3 className="font-outfit text-xl font-semibold text-white mb-3">AI-Powered Protocol Builder</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Session Architect is an AI-powered session planning tool for sound healing practitioners. Input a client's intention, health considerations, and session duration — get a complete sound healing protocol including instrument selection, frequency recommendations, timing for each phase, transition guidance, and body area focus points.
            </p>

            <FeatureList
              accent={accent}
              features={[
                'AI protocol generation from natural language intentions',
                'Instrument library with frequency mappings & therapeutic associations',
                'Visual timeline editor — drag to adjust phase durations',
                'Community protocol sharing marketplace',
                'Client history integration — remembers what worked',
                'Export session plans as PDF for client records',
                '"Quick Session" mode for drop-in sessions',
                'Chakra/meridian overlay suggestions based on keywords',
              ]}
            />

            <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <h4 className="text-sm font-semibold text-white mb-2">Who Buys This</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                New practitioners lacking confidence in session structure (1-3 years), experienced practitioners wanting fresh inspiration, sound healing schools for student training, and wellness centres standardising offerings.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-xl border" style={{ background: `${accent}06`, borderColor: `${accent}15` }}>
              <h4 className="text-sm font-semibold mb-2" style={{ color: accent }}>Why It's Valuable</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Most training covers instrument technique but NOT session design. Practitioners spend 30-60 min planning manually. This reduces that to 2 minutes with evidence-informed protocols. The community marketplace creates a flywheel — more users = more protocols = more value.
              </p>
            </div>

            <RevenuePanel
              accent={accent}
              data={{
                tiers: [
                  { name: 'Free', price: '£0', desc: '3 protocols/month' },
                  { name: 'Pro', price: '£12/mo', desc: 'Unlimited + community' },
                  { name: 'Clinic', price: '£29/mo', desc: 'Multi-practitioner' },
                ],
                market: '~50,000 sound healers globally',
                adoption: '2% → 1,000 users Y1',
                year1: '£120K — £180K ARR',
                year3: '£400K — £600K ARR',
              }}
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─────────────────────────────────────
   APP 2: CLIENT JOURNEY TRACKER
   ───────────────────────────────────── */

function JourneyTrackerMockup() {
  const accent = '#69f0ae'
  const clients = [
    { name: 'Emma Wilson', sessions: 8, active: true },
    { name: 'James Chen', sessions: 5, active: false },
    { name: 'Sarah Patel', sessions: 12, active: false },
    { name: 'Michael Torres', sessions: 3, active: false },
    { name: 'Aisha Rahman', sessions: 6, active: false },
  ]

  const chartData = [
    { session: '1', Stress: 8.5, Sleep: 3.2, Pain: 7.0, Energy: 3.5 },
    { session: '2', Stress: 7.8, Sleep: 4.0, Pain: 6.5, Energy: 4.0 },
    { session: '3', Stress: 7.0, Sleep: 4.8, Pain: 5.8, Energy: 5.0 },
    { session: '4', Stress: 6.2, Sleep: 5.5, Pain: 5.2, Energy: 5.5 },
    { session: '5', Stress: 5.5, Sleep: 6.2, Pain: 4.8, Energy: 6.0 },
    { session: '6', Stress: 4.8, Sleep: 7.0, Pain: 4.0, Energy: 7.0 },
    { session: '7', Stress: 4.0, Sleep: 7.5, Pain: 3.5, Energy: 7.5 },
    { session: '8', Stress: 3.5, Sleep: 8.2, Pain: 3.0, Energy: 8.0 },
  ]

  const sessionCards = [
    { date: '12 Feb 2026', instruments: '🔮 Crystal Bowls, 🎐 Chimes', note: 'Client reported tingling in chest area' },
    { date: '5 Feb 2026', instruments: '🥁 Gong, 🔔 Bells', note: 'Deep emotional release during gong wash' },
    { date: '29 Jan 2026', instruments: '🔮 Crystal Bowls, 🎵 Drone', note: 'First session — established baseline' },
  ]

  return (
    <div className="space-y-4">
      {/* Dashboard */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0d0d1a, #0a0a14)',
          borderColor: `${accent}22`,
          boxShadow: `0 0 60px ${accent}08`,
        }}
      >
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: `${accent}15` }}>
          <TrendingUp className="w-5 h-5" style={{ color: accent }} />
          <span className="font-outfit font-semibold text-sm text-white">Client Journey Tracker</span>
          <span className="text-xs text-gray-500 ml-auto">Dashboard</span>
        </div>

        <div className="flex">
          {/* Client sidebar */}
          <div className="w-44 border-r p-3 space-y-1 hidden md:block" style={{ borderColor: `${accent}10` }}>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Clients</div>
            {clients.map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer text-xs transition-all"
                style={{
                  background: c.active ? `${accent}15` : 'transparent',
                  color: c.active ? accent : '#999',
                }}
              >
                <User className="w-3 h-3" />
                <span className="truncate">{c.name}</span>
                <span className="text-[9px] ml-auto opacity-60">{c.sessions}</span>
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-sm font-semibold text-white">Emma Wilson</h4>
                <span className="text-[10px] text-gray-500">8 sessions • Started 15 Dec 2025</span>
              </div>
              <button
                className="text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 border transition-all hover:brightness-125"
                style={{ background: `${accent}15`, borderColor: `${accent}30`, color: accent }}
              >
                <Download className="w-3 h-3" /> Generate Report
              </button>
            </div>

            {/* Chart */}
            <div className="rounded-xl p-3 bg-white/[0.02] border border-white/[0.05] mb-3" style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barGap={2} barSize={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                  <XAxis dataKey="session" tick={{ fontSize: 10, fill: '#666' }} axisLine={{ stroke: '#ffffff10' }} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#666' }} axisLine={{ stroke: '#ffffff10' }} tickLine={false} domain={[0, 10]} />
                  <Tooltip
                    contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 11 }}
                    itemStyle={{ color: '#ccc' }}
                  />
                  <Bar dataKey="Stress" fill="#ff6b6b" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Sleep" fill="#69f0ae" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Pain" fill="#ffab00" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Energy" fill="#00e5ff" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mb-3 flex-wrap">
              {[
                { label: 'Stress', color: '#ff6b6b', icon: TrendingDown },
                { label: 'Sleep', color: '#69f0ae', icon: TrendingUp },
                { label: 'Pain', color: '#ffab00', icon: TrendingDown },
                { label: 'Energy', color: '#00e5ff', icon: TrendingUp },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[10px]">
                  <div className="w-2 h-2 rounded-full" style={{ background: m.color }} />
                  <span style={{ color: m.color }}>{m.label}</span>
                  <m.icon className="w-3 h-3" style={{ color: m.color }} />
                </div>
              ))}
            </div>

            {/* Before/After */}
            <div className="flex gap-3 mb-3">
              <div className="flex-1 rounded-xl p-3 border text-center" style={{ borderColor: '#ff6b6b22', background: '#ff6b6b06' }}>
                <div className="text-[10px] text-gray-500">Session 1</div>
                <div className="text-2xl my-1">😰</div>
                <div className="text-xs text-gray-400">Stress: <span className="text-red-400 font-semibold">8.5</span></div>
              </div>
              <div className="flex items-center">
                <ArrowRight className="w-4 h-4 text-gray-600" />
              </div>
              <div className="flex-1 rounded-xl p-3 border text-center" style={{ borderColor: `${accent}22`, background: `${accent}06` }}>
                <div className="text-[10px] text-gray-500">Session 8</div>
                <div className="text-2xl my-1">😊</div>
                <div className="text-xs text-gray-400">Stress: <span className="font-semibold" style={{ color: accent }}>3.5</span></div>
              </div>
            </div>

            {/* Session cards */}
            <div className="space-y-2">
              {sessionCards.map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs">
                  <Calendar className="w-3.5 h-3.5 mt-0.5 text-gray-500 shrink-0" />
                  <div>
                    <span className="text-gray-500">{s.date}</span>
                    <span className="mx-1.5 text-gray-600">•</span>
                    <span className="text-gray-400">{s.instruments}</span>
                    <div className="text-gray-500 mt-0.5">{s.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Client check-in phone mockup */}
      <div className="flex justify-center mt-6">
        <PhoneMockup accent={accent}>
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-xs text-gray-500">Pre-Session Check-in</div>
              <div className="text-sm font-outfit font-semibold text-white mt-1">How are you feeling?</div>
            </div>

            {/* Mood selection */}
            <div className="flex justify-center gap-4">
              {[
                { emoji: '😔', label: 'Low' },
                { emoji: '😐', label: 'Okay' },
                { emoji: '🙂', label: 'Good', selected: true },
                { emoji: '😊', label: 'Great' },
              ].map((m, i) => (
                <button
                  key={i}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl transition-all"
                  style={{
                    background: m.selected ? `${accent}20` : 'transparent',
                    border: `1px solid ${m.selected ? accent + '40' : 'transparent'}`,
                  }}
                >
                  <span className="text-xl">{m.emoji}</span>
                  <span className="text-[9px] text-gray-500">{m.label}</span>
                </button>
              ))}
            </div>

            {/* Sliders */}
            {[
              { label: 'Stress Level', value: 60, color: '#ff6b6b' },
              { label: 'Sleep Quality', value: 40, color: '#69f0ae' },
              { label: 'Energy', value: 35, color: '#00e5ff' },
            ].map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-gray-500">{s.label}</span>
                  <span style={{ color: s.color }}>{s.value}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${s.value}%`, background: s.color }} />
                </div>
              </div>
            ))}

            <button
              className="w-full py-2 rounded-xl text-xs font-semibold text-center"
              style={{ background: accent, color: '#0a0a0f' }}
            >
              Submit Check-in
            </button>
          </div>
        </PhoneMockup>
      </div>
    </div>
  )
}

function App2Section() {
  const accent = '#69f0ae'
  return (
    <SectionWrapper id="app-2">
      <GlowOrb color={accent} size="350px" top="5%" left="80%" />
      <GlowOrb color={accent} size="250px" top="70%" left="-5%" delay={2} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: `${accent}15`, color: accent }}>
            APP 2
          </span>
          <Users className="w-5 h-5" style={{ color: accent }} />
        </div>
        <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white mb-2">
          Client Journey Tracker
        </h2>
        <p className="text-lg md:text-xl font-dm italic mb-10" style={{ color: accent }}>
          "Prove your impact, grow your practice"
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Info — left on this one to alternate */}
          <div className="order-2 lg:order-1">
            <h3 className="font-outfit text-xl font-semibold text-white mb-3">Wellness Outcome Dashboard</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Client Journey Tracker is a CRM and outcomes measurement platform for sound therapy practitioners. Before each session, clients complete a 60-second digital check-in rating their current state. After the session, they rate again. Over time, the app builds visual progress dashboards that both practitioner and client can see.
            </p>

            <FeatureList
              accent={accent}
              features={[
                'Client database with session history and notes',
                'Pre/post session digital check-in forms (no app download needed)',
                'Visual progress charts tracking wellness metrics over time',
                'Automated PDF report generation (branded with your logo)',
                'Automated appointment reminders and follow-up messages',
                'Practitioner analytics — busiest days, retention rates',
                'Testimonial collector — prompts happy clients for reviews',
                'Insurance/wellness programme documentation',
                'GDPR-compliant data handling with consent management',
              ]}
            />

            <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <h4 className="text-sm font-semibold text-white mb-2">Who Buys This</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Every sound therapy practitioner wanting to professionalise. Also: massage therapists expanding into sound, yoga studios offering sound baths, corporate wellness providers needing outcome documentation, and NHS complementary therapy programmes.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-xl border" style={{ background: `${accent}06`, borderColor: `${accent}15` }}>
              <h4 className="text-sm font-semibold mb-2" style={{ color: accent }}>Why It's Valuable</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Sound healing's biggest challenge is credibility. This app turns subjective experiences into visual, trackable progress — the most powerful tool for client retention and referrals. When a client SEES their stress score dropping over 6 sessions, they rebook. When they share that chart with friends, you get referrals.
              </p>
            </div>

            <RevenuePanel
              accent={accent}
              data={{
                tiers: [
                  { name: 'Solo', price: '£15/mo', desc: 'Up to 20 clients' },
                  { name: 'Growth', price: '£29/mo', desc: 'Unlimited + branding' },
                  { name: 'Studio', price: '£59/mo', desc: 'Multi-practitioner' },
                ],
                market: '~80,000 practitioners globally',
                adoption: '1.5% → 1,200 users Y1',
                year1: '£180K — £260K ARR',
                year3: '£500K — £900K ARR',
              }}
            />
          </div>

          {/* Mockup */}
          <div className="order-1 lg:order-2">
            <JourneyTrackerMockup />
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─────────────────────────────────────
   APP 3: ROOM TUNER
   ───────────────────────────────────── */

function RoomTunerMockup() {
  const accent = '#ffab00'

  // Radar-like frequency spectrum
  const frequencies = [
    { hz: '64', label: '', value: 0.4 },
    { hz: '120', label: 'Bass Buildup', value: 0.85 },
    { hz: '180', label: '', value: 0.55 },
    { hz: '256', label: '', value: 0.6 },
    { hz: '432', label: 'Sweet Spot', value: 0.9 },
    { hz: '512', label: '', value: 0.7 },
    { hz: '800', label: 'Dead Zone', value: 0.25 },
    { hz: '1K', label: '', value: 0.5 },
    { hz: '2K', label: '', value: 0.45 },
    { hz: '4K', label: '', value: 0.3 },
    { hz: '8K', label: '', value: 0.2 },
    { hz: '16K', label: '', value: 0.15 },
  ]

  const recommendations = [
    { icon: '✅', text: 'This room resonates strongly at F# — use F# bowls for maximum effect', type: 'success' },
    { icon: '⚠️', text: 'Standing wave at 180Hz — avoid positioning client at room centre', type: 'warning' },
    { icon: '💡', text: 'Add soft furnishing to NE corner to reduce 2.1s reverb tail', type: 'info' },
  ]

  const savedRooms = [
    { name: 'Studio A', reverb: '1.8s', rating: 'Excellent' },
    { name: 'Village Hall', reverb: '3.2s', rating: 'Good' },
    { name: "Client's Living Room", reverb: '0.9s', rating: 'Fair' },
  ]

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d0d1a, #0a0a14)',
        borderColor: `${accent}22`,
        boxShadow: `0 0 60px ${accent}08`,
      }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: `${accent}15` }}>
        <Radio className="w-5 h-5" style={{ color: accent }} />
        <span className="font-outfit font-semibold text-sm text-white">Room Tuner</span>
        <span className="text-xs text-gray-500 ml-auto">Acoustic Analyser</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Frequency spectrum — circular display */}
        <div className="relative flex justify-center">
          <div className="relative" style={{ width: 240, height: 240 }}>
            {/* Background circles */}
            {[0.25, 0.5, 0.75, 1].map((r, i) => (
              <div
                key={i}
                className="absolute rounded-full border"
                style={{
                  width: `${r * 100}%`,
                  height: `${r * 100}%`,
                  top: `${(1 - r) * 50}%`,
                  left: `${(1 - r) * 50}%`,
                  borderColor: `${accent}10`,
                }}
              />
            ))}
            {/* Center glow */}
            <div
              className="absolute rounded-full animate-pulse-glow"
              style={{
                width: 40,
                height: 40,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: `radial-gradient(circle, ${accent}40, transparent)`,
              }}
            />
            {/* Frequency points */}
            {frequencies.map((f, i) => {
              const angle = (i / frequencies.length) * 2 * Math.PI - Math.PI / 2
              const radius = f.value * 100
              const x = 120 + Math.cos(angle) * radius
              const y = 120 + Math.sin(angle) * radius
              const labelX = 120 + Math.cos(angle) * 115
              const labelY = 120 + Math.sin(angle) * 115
              return (
                <React.Fragment key={i}>
                  {/* Line from center */}
                  <svg className="absolute inset-0" viewBox="0 0 240 240">
                    <line
                      x1="120" y1="120" x2={x} y2={y}
                      stroke={accent}
                      strokeWidth="1.5"
                      strokeOpacity={f.value * 0.6}
                    />
                    {/* Connect to next point */}
                    {i < frequencies.length - 1 && (() => {
                      const nextAngle = ((i + 1) / frequencies.length) * 2 * Math.PI - Math.PI / 2
                      const nextRadius = frequencies[i + 1].value * 100
                      const nx = 120 + Math.cos(nextAngle) * nextRadius
                      const ny = 120 + Math.sin(nextAngle) * nextRadius
                      return <line x1={x} y1={y} x2={nx} y2={ny} stroke={accent} strokeWidth="1" strokeOpacity="0.3" />
                    })()}
                    {i === frequencies.length - 1 && (() => {
                      const firstAngle = -Math.PI / 2
                      const firstRadius = frequencies[0].value * 100
                      const fx = 120 + Math.cos(firstAngle) * firstRadius
                      const fy = 120 + Math.sin(firstAngle) * firstRadius
                      return <line x1={x} y1={y} x2={fx} y2={fy} stroke={accent} strokeWidth="1" strokeOpacity="0.3" />
                    })()}
                  </svg>
                  {/* Point */}
                  <div
                    className="absolute w-2.5 h-2.5 rounded-full"
                    style={{
                      left: x - 5,
                      top: y - 5,
                      background: accent,
                      boxShadow: `0 0 8px ${accent}80`,
                    }}
                  />
                  {/* Hz label */}
                  <div
                    className="absolute text-[8px] text-gray-500"
                    style={{
                      left: labelX - 12,
                      top: labelY - 5,
                      textAlign: 'center',
                      width: 24,
                    }}
                  >
                    {f.hz}
                  </div>
                  {/* Special labels */}
                  {f.label && (
                    <div
                      className="absolute text-[9px] font-medium whitespace-nowrap"
                      style={{
                        left: x + (Math.cos(angle) > 0 ? 10 : -80),
                        top: y - 6,
                        color: f.value > 0.7 ? accent : '#ff6b6b',
                      }}
                    >
                      {f.label} ({f.hz}Hz)
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* Room map */}
        <div>
          <span className="text-xs text-gray-500 mb-2 block">Room Layout — Placement Recommendations</span>
          <div
            className="relative rounded-xl border overflow-hidden"
            style={{
              height: 140,
              borderColor: `${accent}20`,
              background: `linear-gradient(135deg, ${accent}04, transparent)`,
            }}
          >
            {/* Heat zones */}
            <div className="absolute rounded-full opacity-30" style={{ width: 80, height: 80, top: 10, left: 20, background: `radial-gradient(circle, ${accent}, transparent)` }} />
            <div className="absolute rounded-full opacity-20" style={{ width: 60, height: 60, top: 50, right: 30, background: `radial-gradient(circle, #00e5ff, transparent)` }} />
            <div className="absolute rounded-full opacity-15" style={{ width: 70, height: 70, bottom: 10, left: '40%', background: `radial-gradient(circle, #ff6b6b, transparent)` }} />

            {/* Placement markers */}
            <div className="absolute text-lg" style={{ top: 30, left: 45 }}>🔔</div>
            <div className="absolute text-[9px] text-white/70" style={{ top: 52, left: 30 }}>Bowls here</div>

            <div className="absolute text-lg" style={{ top: 55, left: '48%' }}>👤</div>
            <div className="absolute text-[9px] text-white/70" style={{ top: 77, left: '41%' }}>Client position</div>

            <div className="absolute text-lg" style={{ top: 20, right: 50 }}>🎵</div>
            <div className="absolute text-[9px] text-white/70" style={{ top: 42, right: 30 }}>Gong placement</div>

            {/* Room walls */}
            <div className="absolute inset-3 border border-dashed rounded-lg" style={{ borderColor: `${accent}25` }} />
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-2">
          {recommendations.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 p-2.5 rounded-xl text-xs border"
              style={{
                background: r.type === 'success' ? `${accent}08` : r.type === 'warning' ? '#ff6b6b08' : '#00e5ff08',
                borderColor: r.type === 'success' ? `${accent}18` : r.type === 'warning' ? '#ff6b6b18' : '#00e5ff18',
              }}
            >
              <span className="text-sm shrink-0">{r.icon}</span>
              <span className="text-gray-300">{r.text}</span>
            </div>
          ))}
        </div>

        {/* Saved rooms */}
        <div>
          <span className="text-xs text-gray-500 mb-2 block">Saved Room Profiles</span>
          <div className="flex gap-2">
            {savedRooms.map((room, i) => (
              <div
                key={i}
                className="flex-1 rounded-xl p-2.5 border text-center"
                style={{ background: `${accent}06`, borderColor: `${accent}12` }}
              >
                <div className="text-xs font-medium text-white/80">{room.name}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">RT60: {room.reverb}</div>
                <div className="text-[10px] mt-0.5" style={{ color: accent }}>{room.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function App3Section() {
  const accent = '#ffab00'
  return (
    <SectionWrapper id="app-3">
      <GlowOrb color={accent} size="350px" top="5%" left="5%" />
      <GlowOrb color={accent} size="250px" top="60%" left="90%" delay={2} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: `${accent}15`, color: accent }}>
            APP 3
          </span>
          <Radio className="w-5 h-5" style={{ color: accent }} />
        </div>
        <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white mb-2">
          Room Tuner
        </h2>
        <p className="text-lg md:text-xl font-dm italic mb-10" style={{ color: accent }}>
          "Know your space, master your sound"
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Mockup */}
          <div className="animate-breathe">
            <RoomTunerMockup />
          </div>

          {/* Info */}
          <div>
            <h3 className="font-outfit text-xl font-semibold text-white mb-3">Acoustic Space Analyser</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Room Tuner uses the device's microphone to analyse the acoustic properties of any space. The practitioner plays a test tone or claps, and the app measures frequency response, reverb time (RT60), standing wave patterns, and resonant modes. It then provides actionable recommendations for instrument selection, placement, and session adjustments.
            </p>

            <FeatureList
              accent={accent}
              features={[
                'One-tap room analysis using device microphone',
                'Frequency response mapping — amplified & absorbed frequencies',
                'Reverb time measurement (RT60) with session-type recommendations',
                'Standing wave detection with visual room mapping',
                'Instrument recommendation engine matched to room acoustics',
                'Client & practitioner placement suggestions',
                'Save multiple room profiles for different venues',
                '"Quick Check" mode for mobile practitioners',
                'Educational overlays explaining acoustic principles',
              ]}
            />

            <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <h4 className="text-sm font-semibold text-white mb-2">Who Buys This</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Mobile sound healers working in different venues weekly, studio owners optimising their space, sound healing teachers demonstrating acoustics, event organisers setting up in unusual venues (churches, caves), and recording artists.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-xl border" style={{ background: `${accent}06`, borderColor: `${accent}15` }}>
              <h4 className="text-sm font-semibold mb-2" style={{ color: accent }}>Why It's Valuable</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                No tool bridges professional acoustic analysis and sound healing practice. Pro tools (REW, Smaart) cost hundreds and require audio engineering knowledge. Room Tuner translates complex acoustics into simple, actionable guidance in the language sound healers understand.
              </p>
            </div>

            <RevenuePanel
              accent={accent}
              data={{
                tiers: [
                  { name: 'Basic', price: '£19.99', desc: 'One-time, 1 room' },
                  { name: 'Pro', price: '£7.99/mo', desc: 'Unlimited rooms' },
                  { name: 'Bundle', price: '£16.99/mo', desc: '+ Session Architect' },
                ],
                market: '~50K healers + ~200K adjacent',
                adoption: '3% → 1,500 purchases Y1',
                year1: '£90K — £150K',
                year3: '£250K — £400K',
              }}
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─────────────────────────────────────
   APP 4: HARMONIC INTAKE
   ───────────────────────────────────── */

function HarmonicIntakeMockup() {
  const accent = '#b388ff'

  const history = [
    { date: '12 Feb', fundamental: 'G#2', overtone: '72%' },
    { date: '29 Jan', fundamental: 'A2', overtone: '68%' },
    { date: '15 Jan', fundamental: 'G2', overtone: '64%' },
  ]

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d0d1a, #0a0a14)',
        borderColor: `${accent}22`,
        boxShadow: `0 0 60px ${accent}08`,
      }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: `${accent}15` }}>
        <Mic className="w-5 h-5" style={{ color: accent }} />
        <span className="font-outfit font-semibold text-sm text-white">Harmonic Intake</span>
        <span className="text-xs text-gray-500 ml-auto">Voice Analysis</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Waveform visualisation */}
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-recording-pulse" />
            <span className="text-xs text-red-400">Recording...</span>
            <span className="text-xs text-gray-500 ml-auto">00:08 / 00:15</span>
          </div>
          <div
            className="h-16 rounded-xl overflow-hidden flex items-center justify-center gap-px px-2"
            style={{ background: `${accent}06`, border: `1px solid ${accent}15` }}
          >
            {[...Array(60)].map((_, i) => {
              const height = Math.random() * 40 + 8
              return (
                <div
                  key={i}
                  className="animate-pulse-glow"
                  style={{
                    width: 2,
                    height: `${height}px`,
                    background: `linear-gradient(180deg, ${accent}, ${accent}40)`,
                    borderRadius: 1,
                    animationDelay: `${i * 0.05}s`,
                    animationDuration: `${1 + Math.random()}s`,
                  }}
                />
              )
            })}
          </div>
        </div>

        {/* Frequency Profile — Mandala-style */}
        <div className="relative flex justify-center py-2">
          <div className="relative" style={{ width: 220, height: 220 }}>
            {/* Outer ring segments (petals) */}
            <svg viewBox="0 0 220 220" className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '30s' }}>
              {[...Array(12)].map((_, i) => {
                const angle = (i / 12) * 2 * Math.PI
                const r1 = 65
                const r2 = 90 + Math.random() * 15
                const cx = 110
                const cy = 110
                const x1 = cx + Math.cos(angle - 0.15) * r1
                const y1 = cy + Math.sin(angle - 0.15) * r1
                const x2 = cx + Math.cos(angle) * r2
                const y2 = cy + Math.sin(angle) * r2
                const x3 = cx + Math.cos(angle + 0.15) * r1
                const y3 = cy + Math.sin(angle + 0.15) * r1
                const opacity = 0.2 + Math.random() * 0.4
                return (
                  <path
                    key={i}
                    d={`M ${x1} ${y1} Q ${x2} ${y2} ${x3} ${y3} L ${cx} ${cy} Z`}
                    fill={accent}
                    fillOpacity={opacity}
                    stroke={accent}
                    strokeWidth="0.5"
                    strokeOpacity={opacity + 0.1}
                  />
                )
              })}
            </svg>

            {/* Inner circles */}
            {[40, 55, 70, 85].map((r, i) => (
              <div
                key={i}
                className="absolute rounded-full border"
                style={{
                  width: r * 2,
                  height: r * 2,
                  top: 110 - r,
                  left: 110 - r,
                  borderColor: `${accent}${10 + i * 5}`,
                }}
              />
            ))}

            {/* Center info */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-[10px] text-gray-500">Your Natural Tone</div>
                <div className="text-2xl font-outfit font-bold" style={{ color: accent }}>G#2</div>
                <div className="text-[10px] text-gray-400">103.8 Hz</div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile metrics */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl p-3 border" style={{ background: `${accent}06`, borderColor: `${accent}12` }}>
            <div className="text-[10px] text-gray-500">Overtone Richness</div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '72%', background: accent }} />
              </div>
              <span className="text-xs font-semibold" style={{ color: accent }}>72%</span>
            </div>
            <div className="text-[9px] text-gray-500 mt-1">Rich harmonic voice</div>
          </div>

          <div className="rounded-xl p-3 border" style={{ background: `${accent}06`, borderColor: `${accent}12` }}>
            <div className="text-[10px] text-gray-500">Dominant Harmonics</div>
            <div className="text-xs font-medium text-white/80 mt-1">3rd & 5th</div>
            <div className="text-[9px] text-gray-500 mt-1">Heart & throat centres</div>
          </div>
        </div>

        {/* Vocal tension map */}
        <div className="rounded-xl p-3 border" style={{ background: `${accent}06`, borderColor: `${accent}12` }}>
          <div className="text-[10px] text-gray-500 mb-2">Vocal Tension Map</div>
          <div className="flex items-center gap-4">
            {/* Simple throat diagram */}
            <div className="relative" style={{ width: 50, height: 70 }}>
              <svg viewBox="0 0 50 70" className="w-full h-full">
                {/* Head outline */}
                <ellipse cx="25" cy="18" rx="16" ry="18" fill="none" stroke="#444" strokeWidth="1" />
                {/* Neck */}
                <rect x="16" y="35" width="18" height="30" rx="5" fill="none" stroke="#444" strokeWidth="1" />
                {/* Tension zones */}
                <ellipse cx="25" cy="20" rx="8" ry="6" fill="#69f0ae" fillOpacity="0.3" /> {/* Head - relaxed */}
                <ellipse cx="25" cy="38" rx="6" ry="5" fill="#ffab00" fillOpacity="0.3" /> {/* Upper throat - mild */}
                <ellipse cx="25" cy="52" rx="7" ry="6" fill="#69f0ae" fillOpacity="0.3" /> {/* Lower throat - relaxed */}
              </svg>
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2 text-[10px]">
                <div className="w-2 h-2 rounded-full bg-green-accent" />
                <span className="text-gray-400">Head region — Relaxed</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <div className="w-2 h-2 rounded-full bg-amber-accent" />
                <span className="text-gray-400">Upper throat — Mild tension</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <div className="w-2 h-2 rounded-full bg-green-accent" />
                <span className="text-gray-400">Lower throat — Relaxed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Session Recommendations */}
        <div className="space-y-1.5">
          <div className="text-[10px] text-gray-500">Session Recommendations</div>
          {[
            'Suggested drone note: G# — matches your fundamental for deep resonance',
            'Complementary intervals: Perfect 5th (D#) for expansion, Minor 3rd (B) for emotional release',
            'Instruments: Prioritise crystal bowls in G# and D#, avoid sharp metallic tones',
          ].map((rec, i) => (
            <div key={i} className="flex items-start gap-2 text-[11px] text-gray-300 p-2 rounded-lg bg-white/[0.02]">
              <Music className="w-3 h-3 mt-0.5 shrink-0" style={{ color: accent }} />
              <span>{rec}</span>
            </div>
          ))}
        </div>

        {/* History */}
        <div>
          <div className="text-[10px] text-gray-500 mb-2">Profile History</div>
          <div className="flex gap-2">
            {history.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-xl p-2 border text-center"
                style={{ background: `${accent}06`, borderColor: `${accent}12` }}
              >
                <div className="text-[10px] text-gray-500">{h.date}</div>
                <div className="text-xs font-semibold text-white/80 mt-0.5">{h.fundamental}</div>
                <div className="text-[9px] text-gray-500">Overtones: {h.overtone}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function App4Section() {
  const accent = '#b388ff'
  return (
    <SectionWrapper id="app-4">
      <GlowOrb color={accent} size="400px" top="0%" left="70%" />
      <GlowOrb color={accent} size="300px" top="50%" left="-10%" delay={2} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: `${accent}15`, color: accent }}>
            APP 4
          </span>
          <Mic className="w-5 h-5" style={{ color: accent }} />
        </div>
        <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white mb-2">
          Harmonic Intake
        </h2>
        <p className="text-lg md:text-xl font-dm italic mb-10" style={{ color: accent }}>
          "Every voice tells a story. Learn to read it."
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Info — left side for alternation */}
          <div className="order-2 lg:order-1">
            <h3 className="font-outfit text-xl font-semibold text-white mb-3">Client Frequency Profiling</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Harmonic Intake creates a unique "frequency fingerprint" for each client. The client hums or sustains a comfortable tone for 10-15 seconds. The app analyses vocal fundamental frequency, overtone series, harmonic ratios, vocal tension patterns, and tonal stability — generating a personalised Frequency Profile that tailors the entire session approach.
            </p>

            <FeatureList
              accent={accent}
              features={[
                'Voice recording and real-time frequency analysis (FFT-based)',
                'Frequency Profile generation — unique "sonic signature"',
                'Fundamental frequency detection with musical note mapping',
                'Overtone series analysis — present vs weak harmonics',
                'Vocal tension assessment through micro-tremor analysis',
                'Personalised instrument & frequency recommendations',
                'Session-over-session tracking — how the voice changes',
                'Beautiful, shareable profile visualisations',
                'Practitioner notes overlay for clinical observations',
                'Research mode — aggregate anonymised data for patterns',
              ]}
            />

            <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <h4 className="text-sm font-semibold text-white mb-2">Who Buys This</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Sound healers wanting a cutting-edge differentiator, voice therapists and vocal coaches, holistic health practitioners (naturopaths, acupuncturists), sound healing researchers, and wellness influencers who showcase visual profiles on social media (free marketing).
              </p>
            </div>

            <div className="mt-4 p-4 rounded-xl border" style={{ background: `${accent}06`, borderColor: `${accent}15` }}>
              <h4 className="text-sm font-semibold mb-2" style={{ color: accent }}>Why It's Valuable</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                The most UNIQUE app — nothing like it exists. It transforms intake from "tell me how you feel" into a scientifically-grounded, visually stunning assessment. The "wow factor" of seeing your own voice visualised drives word-of-mouth. Practitioners can charge premium rates for this genuinely differentiated, personalised service.
              </p>
            </div>

            <RevenuePanel
              accent={accent}
              data={{
                tiers: [
                  { name: 'Free', price: '£0', desc: '5 analyses/month' },
                  { name: 'Pro', price: '£14.99/mo', desc: 'Unlimited + tracking' },
                  { name: 'Research', price: '£39.99/mo', desc: 'Data export + API' },
                ],
                market: '~50K healers + ~100K voice therapists',
                adoption: '2.5% → 1,250 Pro users Y1',
                year1: '£150K — £225K ARR',
                year3: '£450K — £700K ARR',
              }}
            />
          </div>

          {/* Mockup */}
          <div className="order-1 lg:order-2 animate-breathe">
            <HarmonicIntakeMockup />
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─────────────────────────────────────
   APP 5: SOUNDRX
   ───────────────────────────────────── */

function SoundRxMockup() {
  const accent = '#ff6b6b'

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Practitioner side */}
        <div
          className="rounded-2xl border overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0d0d1a, #0a0a14)',
            borderColor: `${accent}22`,
            boxShadow: `0 0 40px ${accent}06`,
          }}
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: `${accent}15` }}>
            <Settings className="w-4 h-4" style={{ color: accent }} />
            <span className="text-xs font-semibold text-white">Practitioner View</span>
          </div>

          <div className="p-3 space-y-3">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Create Prescription</div>

            {/* Client select */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border text-xs" style={{ borderColor: `${accent}18`, background: `${accent}06` }}>
              <User className="w-3 h-3 text-gray-500" />
              <span className="text-gray-300">Sarah Johnson</span>
              <ChevronRight className="w-3 h-3 text-gray-600 ml-auto" />
            </div>

            {/* Type selector */}
            <div>
              <div className="text-[10px] text-gray-500 mb-1">Prescription Type</div>
              <div className="grid grid-cols-2 gap-1.5">
                {['Listening Practice', 'Humming Exercise', 'Breathing with Tone', 'Guided Visualisation'].map((type, i) => (
                  <div
                    key={i}
                    className="px-2 py-1.5 rounded-lg text-[10px] text-center border cursor-pointer transition-all"
                    style={{
                      background: i === 0 ? `${accent}20` : 'transparent',
                      borderColor: i === 0 ? `${accent}40` : '#ffffff10',
                      color: i === 0 ? accent : '#888',
                    }}
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>

            {/* Frequency dial */}
            <div className="flex items-center gap-3">
              <div className="relative" style={{ width: 60, height: 60 }}>
                <svg viewBox="0 0 60 60" className="w-full h-full">
                  <circle cx="30" cy="30" r="26" fill="none" stroke="#ffffff08" strokeWidth="3" />
                  <circle
                    cx="30" cy="30" r="26" fill="none" stroke={accent} strokeWidth="3"
                    strokeDasharray="163.36" strokeDashoffset="40"
                    strokeLinecap="round" transform="rotate(-90 30 30)"
                  />
                  <text x="30" y="28" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">396</text>
                  <text x="30" y="38" textAnchor="middle" fill="#888" fontSize="7">Hz</text>
                </svg>
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-gray-500">Waveform</span>
                  <span className="text-gray-300">Sine Wave</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-gray-500">Duration</span>
                  <span className="text-gray-300">10 minutes</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-gray-500">Schedule</span>
                  <span className="text-gray-300">AM + PM × 7 days</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div
              className="rounded-lg p-2 text-[10px] text-gray-400 italic border"
              style={{ borderColor: `${accent}12`, background: `${accent}04` }}
            >
              "Listen with headphones, focus on your heart space"
            </div>

            {/* Send button */}
            <button
              className="w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
              style={{ background: accent, color: '#0a0a0f' }}
            >
              <Send className="w-3 h-3" /> Send Prescription
            </button>

            {/* Compliance mini-dashboard */}
            <div className="space-y-1.5 pt-2 border-t" style={{ borderColor: '#ffffff08' }}>
              <div className="text-[10px] text-gray-500">Client Compliance</div>
              <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white/[0.02] text-[10px]">
                <span className="text-gray-400">Sarah</span>
                <span className="text-green-accent flex items-center gap-1">85% ✅</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white/[0.02] text-[10px]">
                <span className="text-gray-400">James</span>
                <span className="text-amber-accent flex items-center gap-1">40% ⚠️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Client side — phone mockup */}
        <div className="flex justify-center">
          <PhoneMockup accent={accent}>
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-[10px] text-gray-500">Today's Practice</div>
                <div className="text-xs font-outfit font-semibold text-white mt-0.5">Evening Listening</div>
              </div>

              {/* Play button with progress ring */}
              <div className="flex justify-center py-2">
                <div className="relative" style={{ width: 100, height: 100 }}>
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#ffffff08" strokeWidth="4" />
                    <circle
                      cx="50" cy="50" r="44" fill="none" stroke={accent} strokeWidth="4"
                      strokeDasharray="276.46" strokeDashoffset="276.46"
                      strokeLinecap="round" transform="rotate(-90 50 50)"
                      className="animate-pulse-glow"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: `${accent}20` }}
                    >
                      <Play className="w-6 h-6 ml-0.5" style={{ color: accent }} fill={accent} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="text-xl font-outfit font-bold text-white">10:00</div>
                <div className="text-[10px] text-gray-500">396Hz Sine Wave</div>
              </div>

              {/* Post-practice rating */}
              <div className="text-center">
                <div className="text-[10px] text-gray-500 mb-1.5">How do you feel?</div>
                <div className="flex justify-center gap-4">
                  <Frown className="w-6 h-6 text-gray-600 cursor-pointer hover:text-red-400 transition-colors" />
                  <Meh className="w-6 h-6 text-gray-600 cursor-pointer hover:text-amber-400 transition-colors" />
                  <Smile className="w-6 h-6 text-green-accent cursor-pointer" />
                </div>
              </div>

              {/* Streak */}
              <div className="flex items-center justify-center gap-1.5 text-xs">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="text-white font-semibold">5 day streak!</span>
              </div>

              {/* Calendar */}
              <div className="grid grid-cols-7 gap-1">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <div key={i} className="text-center text-[8px] text-gray-600">{d}</div>
                ))}
                {[true, true, true, true, true, false, false].map((done, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-md flex items-center justify-center"
                    style={{
                      background: done ? `${accent}20` : '#ffffff06',
                    }}
                  >
                    {done && <Check className="w-2.5 h-2.5" style={{ color: accent }} />}
                  </div>
                ))}
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </div>
  )
}

function App5Section() {
  const accent = '#ff6b6b'
  return (
    <SectionWrapper id="app-5">
      <GlowOrb color={accent} size="350px" top="5%" left="5%" />
      <GlowOrb color={accent} size="250px" top="55%" left="85%" delay={2} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: `${accent}15`, color: accent }}>
            APP 5
          </span>
          <Pill className="w-5 h-5" style={{ color: accent }} />
        </div>
        <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white mb-2">
          SoundRx
        </h2>
        <p className="text-lg md:text-xl font-dm italic mb-10" style={{ color: accent }}>
          "Healing doesn't stop when the session ends"
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Mockup */}
          <div>
            <SoundRxMockup />
          </div>

          {/* Info */}
          <div>
            <h3 className="font-outfit text-xl font-semibold text-white mb-3">Prescription Homework App for Clients</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              SoundRx extends sound healing beyond the treatment room. After each session, the practitioner creates a personalised "sound prescription" — a specific listening practice, humming exercise, or guided audio experience for home use. Clients receive via web link (no app download), with built-in audio playback, scheduling reminders, and progress tracking.
            </p>

            <FeatureList
              accent={accent}
              features={[
                'Practitioner prescription builder — templates or custom',
                'Built-in audio: pure tones, binaural beats, nature sounds, bowls',
                'Upload custom audio — personalised tracks for clients',
                'Client delivery via web link — no app download barrier',
                'Push notification reminders for scheduled practices',
                'Streak gamification and completion tracking',
                'Post-practice mood/symptom quick-check',
                'Practitioner compliance dashboard',
                'Client self-service store for premium audio packs',
                'Integration-ready with Session Architect & Journey Tracker',
              ]}
            />

            <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <h4 className="text-sm font-semibold text-white mb-2">Who Buys This</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Sound healers providing ongoing value between sessions, therapists struggling with client compliance, practitioners creating passive income through audio content, wellness businesses wanting "take-home" digital products, and online sound healers needing a delivery mechanism.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-xl border" style={{ background: `${accent}06`, borderColor: `${accent}15` }}>
              <h4 className="text-sm font-semibold mb-2" style={{ color: accent }}>Why It's Valuable</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                The #1 factor in healing outcomes is consistency between sessions. Most clients forget "homework" by the next day. SoundRx makes compliance effortless — one tap away. It justifies higher session fees, increases perceived value, creates touch-points between sessions, and opens passive income through premium audio content.
              </p>
            </div>

            <RevenuePanel
              accent={accent}
              data={{
                tiers: [
                  { name: 'Starter', price: '£9.99/mo', desc: '10 active Rx' },
                  { name: 'Professional', price: '£19.99/mo', desc: 'Unlimited + custom' },
                  { name: 'Business', price: '£39.99/mo', desc: 'Multi-practitioner' },
                ],
                market: '~80,000 practitioners globally',
                adoption: '2% → 1,600 users Y1',
                year1: '£200K — £300K ARR',
                year3: '£600K — £1M ARR',
              }}
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─────────────────────────────────────
   COMPARISON & DECISION SECTION
   ───────────────────────────────────── */

function ComparisonSection() {
  const ref = useScrollReveal()

  const comparisonData = [
    { criteria: 'Uniqueness', sa: 3, jt: 2, rt: 4, hi: 5, rx: 3 },
    { criteria: 'Build Complexity', sa: 'Med', jt: 'Med-High', rt: 'High', hi: 'High', rx: 'Med' },
    { criteria: 'Time to MVP', sa: '6-8 wk', jt: '8-12 wk', rt: '10-14 wk', hi: '8-12 wk', rx: '6-10 wk' },
    { criteria: 'Market Competition', sa: 'Low', jt: 'Medium', rt: 'Very Low', hi: 'None', rx: 'Low' },
    { criteria: 'Viral Potential', sa: 'Medium', jt: 'Low', rt: 'Medium', hi: 'Very High', rx: 'High' },
    { criteria: 'Recurring Revenue', sa: 'Strong', jt: 'Very Strong', rt: 'Moderate', hi: 'Strong', rx: 'Very Strong' },
  ]

  const revenueProjections = [
    { name: 'Session Architect', y1: 150, y3: 500, color: '#00e5ff' },
    { name: 'Journey Tracker', y1: 220, y3: 700, color: '#69f0ae' },
    { name: 'Room Tuner', y1: 120, y3: 325, color: '#ffab00' },
    { name: 'Harmonic Intake', y1: 188, y3: 575, color: '#b388ff' },
    { name: 'SoundRx', y1: 250, y3: 800, color: '#ff6b6b' },
  ]

  const stars = (n) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-3 h-3"
            style={{ color: i < n ? '#ffab00' : '#333' }}
            fill={i < n ? '#ffab00' : 'none'}
          />
        ))}
      </div>
    )
  }

  const apps = [
    { short: 'SA', name: 'Session Architect', color: '#00e5ff' },
    { short: 'JT', name: 'Journey Tracker', color: '#69f0ae' },
    { short: 'RT', name: 'Room Tuner', color: '#ffab00' },
    { short: 'HI', name: 'Harmonic Intake', color: '#b388ff' },
    { short: 'Rx', name: 'SoundRx', color: '#ff6b6b' },
  ]

  return (
    <section ref={ref} className="section-animate relative w-full py-20 md:py-32 px-4 md:px-8 lg:px-16 overflow-hidden">
      <GlowOrb color="#00e5ff" size="250px" top="5%" left="10%" />
      <GlowOrb color="#ff6b6b" size="250px" top="5%" left="70%" delay={2} />
      <GlowOrb color="#b388ff" size="200px" top="60%" left="40%" delay={4} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] text-sm text-gray-400 mb-6">
            <Target className="w-4 h-4 text-cyan-accent" />
            Comparison & Decision Matrix
          </div>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white">
            Which One Should I Build?
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto mb-12">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 text-gray-500 font-normal text-xs">Criteria</th>
                {apps.map((a, i) => (
                  <th key={i} className="py-3 px-3 text-center">
                    <div className="text-xs font-semibold" style={{ color: a.color }}>{a.short}</div>
                    <div className="text-[9px] text-gray-500 hidden md:block">{a.name}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Uniqueness row with stars */}
              <tr className="border-t border-white/[0.05]">
                <td className="py-3 px-4 text-gray-400 text-xs">Uniqueness</td>
                {[3, 2, 4, 5, 3].map((n, i) => (
                  <td key={i} className="py-3 px-3 text-center">{stars(n)}</td>
                ))}
              </tr>
              {/* Revenue rows */}
              <tr className="border-t border-white/[0.05]">
                <td className="py-3 px-4 text-gray-400 text-xs">Revenue Y1</td>
                {['£150K', '£220K', '£120K', '£188K', '£250K'].map((v, i) => (
                  <td key={i} className="py-3 px-3 text-center text-xs font-semibold" style={{ color: apps[i].color }}>{v}</td>
                ))}
              </tr>
              <tr className="border-t border-white/[0.05]">
                <td className="py-3 px-4 text-gray-400 text-xs">Revenue Y3</td>
                {['£500K', '£700K', '£325K', '£575K', '£800K'].map((v, i) => (
                  <td key={i} className="py-3 px-3 text-center text-xs font-semibold" style={{ color: apps[i].color }}>{v}</td>
                ))}
              </tr>
              {comparisonData.slice(1).map((row, ri) => (
                <tr key={ri} className="border-t border-white/[0.05]">
                  <td className="py-3 px-4 text-gray-400 text-xs">{row.criteria}</td>
                  {[row.sa, row.jt, row.rt, row.hi, row.rx].map((v, i) => (
                    <td key={i} className="py-3 px-3 text-center text-xs text-gray-300">{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Revenue Projection Chart */}
        <div className="mb-12">
          <h3 className="font-outfit text-xl font-semibold text-white mb-4 text-center">Revenue Projections (£K)</h3>
          <div className="rounded-2xl p-6 border bg-white/[0.02] border-white/[0.05]" style={{ height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueProjections} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff06" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#888' }}
                  axisLine={{ stroke: '#ffffff10' }}
                  tickLine={false}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={60}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#666' }}
                  axisLine={{ stroke: '#ffffff10' }}
                  tickLine={false}
                  label={{ value: '£K', position: 'insideTopLeft', fill: '#666', fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }}
                  itemStyle={{ color: '#ccc' }}
                  formatter={(value) => [`£${value}K`, '']}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="y1" name="Year 1" radius={[4, 4, 0, 0]} barSize={20}>
                  {revenueProjections.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.6} />
                  ))}
                </Bar>
                <Bar dataKey="y3" name="Year 3" radius={[4, 4, 0, 0]} barSize={20}>
                  {revenueProjections.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-6">
          <h3 className="font-outfit text-2xl md:text-3xl font-bold text-white text-center mb-8">
            My Recommendation
          </h3>

          {/* Power Move */}
          <div
            className="rounded-2xl p-6 md:p-8 border"
            style={{
              background: 'linear-gradient(135deg, #b388ff08, #b388ff03)',
              borderColor: '#b388ff30',
              boxShadow: '0 0 40px #b388ff10',
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-violet-accent" />
              <h4 className="font-outfit text-xl font-bold text-white">The Power Move: Build Harmonic Intake First</h4>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Harmonic Intake is the most unique concept in this suite — <span className="text-violet-accent font-medium">zero competition</span> in the market. It has the highest viral potential because clients naturally share their voice profile visualisations on social media, creating organic marketing. It serves as a <span className="text-violet-accent font-medium">Trojan horse</span> into the practitioner market — once they use one app, they'll buy others from the suite. Most importantly, it creates a <span className="text-violet-accent font-medium">proprietary dataset</span> of voice-frequency profiles that becomes a defensible moat over time. No one else has this data.
            </p>
          </div>

          {/* Safe Money */}
          <div
            className="rounded-2xl p-6 md:p-8 border"
            style={{
              background: 'linear-gradient(135deg, #ff6b6b08, #ff6b6b03)',
              borderColor: '#ff6b6b30',
              boxShadow: '0 0 40px #ff6b6b10',
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-rose-accent" />
              <h4 className="font-outfit text-xl font-bold text-white">The Safe Money: Build SoundRx First</h4>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              SoundRx has the <span className="text-rose-accent font-medium">clearest path to revenue</span> with the lowest technical risk. It works for any modality (not just sound healing), giving it the broadest potential market. The daily-use habit loop creates the <span className="text-rose-accent font-medium">strongest lock-in</span> — once clients are using it daily, neither they nor their practitioner will churn. The audio store creates an additional passive income stream with minimal marginal cost.
            </p>
          </div>

          {/* Ecosystem Play */}
          <div
            className="rounded-2xl p-6 md:p-8 border"
            style={{
              background: 'linear-gradient(135deg, #69f0ae06, #00e5ff04)',
              borderColor: '#69f0ae25',
              boxShadow: '0 0 40px #69f0ae08',
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-green-accent" />
              <h4 className="font-outfit text-xl font-bold text-white">The Ecosystem Play: Build Journey Tracker + SoundRx Together</h4>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              These two apps naturally integrate — <span className="text-green-accent font-medium">session outcomes feed prescription adjustments</span>. If a client's stress scores aren't improving, the practitioner adjusts the prescription. Together they create a complete practitioner platform that's <span className="text-green-accent font-medium">extremely sticky</span> — practitioners won't leave because their entire client history and workflow lives there. Combined Year 3 revenue potential: <span className="text-white font-bold">£1.1M — £1.9M ARR</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────
   FOOTER
   ───────────────────────────────────── */

function Footer() {
  return (
    <footer className="relative w-full py-16 px-4 text-center border-t border-white/[0.05]">
      <div className="max-w-2xl mx-auto">
        <Waves className="w-8 h-8 mx-auto text-gray-700 mb-4" />
        <p className="text-gray-600 text-sm font-dm">
          Sound Therapy App Suite — Visual Showcase & Business Case
        </p>
        <p className="text-gray-700 text-xs mt-2">
          Built for evaluation purposes. All revenue projections are estimates based on market research.
        </p>
        <div className="flex justify-center gap-4 mt-6">
          {['#00e5ff', '#69f0ae', '#ffab00', '#b388ff', '#ff6b6b'].map((c, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full animate-pulse-glow"
              style={{ background: c, animationDelay: `${i * 0.4}s` }}
            />
          ))}
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────
   MAIN APP
   ───────────────────────────────────── */

export default function App() {
  return (
    <div className="min-h-screen bg-base text-gray-200 overflow-x-hidden">
      <HeroSection />

      {/* Divider */}
      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-accent/30 to-transparent" />
      </div>

      <App1Section />

      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-green-accent/30 to-transparent" />
      </div>

      <App2Section />

      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-accent/30 to-transparent" />
      </div>

      <App3Section />

      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-violet-accent/30 to-transparent" />
      </div>

      <App4Section />

      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-accent/30 to-transparent" />
      </div>

      <App5Section />

      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <ComparisonSection />
      <Footer />
    </div>
  )
}
