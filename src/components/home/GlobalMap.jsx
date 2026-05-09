import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from '../common/ScrollReveal'
import 'leaflet/dist/leaflet.css'

const offices = [
  { city: 'Jabalpur',  state: 'Madhya Pradesh',    country: 'India',          lat: 23.1815,  lng: 79.9864,   type: 'HQ',        agents: '5,000+' },
  { city: 'New York',  state: 'New York',           country: 'United States',  lat: 40.7128,  lng: -74.0060,  type: 'Delivery',  agents: '2,000+' },
  { city: 'London',    state: 'England',            country: 'United Kingdom', lat: 51.5074,  lng: -0.1278,   type: 'Delivery',  agents: '1,500+' },
  { city: 'Dubai',     state: 'Dubai Emirate',      country: 'UAE',            lat: 25.2048,  lng: 55.2708,   type: 'Delivery',  agents: '800+'   },
  { city: 'Mumbai',    state: 'Maharashtra',        country: 'India',          lat: 19.0760,  lng: 72.8777,   type: 'Delivery',  agents: '3,500+' },
  { city: 'Singapore', state: 'City-State',         country: 'Singapore',      lat: 1.3521,   lng: 103.8198,  type: 'Delivery',  agents: '600+'   },
  { city: 'Manila',    state: 'Metro Manila',       country: 'Philippines',    lat: 14.5995,  lng: 120.9842,  type: 'Delivery',  agents: '4,200+' },
  { city: 'Sao Paulo', state: 'Sao Paulo',          country: 'Brazil',         lat: -23.5505, lng: -46.6333,  type: 'Delivery',  agents: '900+'   },
  { city: 'Sydney',    state: 'New South Wales',    country: 'Australia',      lat: -33.8688, lng: 151.2093,  type: 'Delivery',  agents: '500+'   },
]

const regions = [
  { name: 'Americas', agents: '3,500+', flag: '🌎', color: 'from-blue-500/20 to-blue-600/10', border: 'border-blue-500/20' },
  { name: 'EMEA',     agents: '4,200+', flag: '🌍', color: 'from-purple-500/20 to-purple-600/10', border: 'border-purple-500/20' },
  { name: 'APAC',     agents: '7,300+', flag: '🌏', color: 'from-cyan-500/20 to-cyan-600/10', border: 'border-cyan-500/20' },
]

const pinColors = { HQ: '#6366f1', Regional: '#22d3ee', Delivery: '#a855f7' }
const pinGlows  = { HQ: 'rgba(99,102,241,0.8)', Regional: 'rgba(34,211,238,0.8)', Delivery: 'rgba(168,85,247,0.8)' }

function LiveMap() {
  const mapRef = useRef(null)
  const instanceRef = useRef(null)

  useEffect(() => {
    if (instanceRef.current) return // already initialized

    async function init() {
      const L = (await import('leaflet')).default

      if (!mapRef.current || instanceRef.current) return

      // Init map centered on world view
      const map = L.map(mapRef.current, {
        center: [20, 10],
        zoom: 2,
        minZoom: 2,
        maxZoom: 10,
        zoomControl: true,
        scrollWheelZoom: true,
        attributionControl: false,
      })
      instanceRef.current = map

      // Dark gray base tiles — Esri World Dark Gray (no labels, free, no API key)
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16,
        attribution: '',
      }).addTo(map)

      // English country/city label overlay — Esri Dark Gray Reference
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16,
        attribution: '',
        opacity: 0.85,
      }).addTo(map)

      // Custom glowing markers + popups
      offices.forEach((office) => {
        const color = pinColors[office.type]
        const glow  = pinGlows[office.type]
        const isHQ  = office.type === 'HQ'

        // Custom HTML marker
        const icon = L.divIcon({
          className: '',
          html: `
            <div style="position:relative;display:flex;align-items:center;justify-content:center;width:${isHQ ? 20 : 14}px;height:${isHQ ? 20 : 14}px;">
              <span style="
                position:absolute;inset:0;border-radius:50%;
                background:${glow.replace('0.8','0.25')};
                animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;
                animation-delay:${Math.random()*1.5}s;
              "></span>
              <span style="
                position:absolute;inset:0;border-radius:50%;
                background:${glow.replace('0.8','0.15')};
                animation:ping 2.5s cubic-bezier(0,0,0.2,1) infinite;
                animation-delay:${Math.random()*1.5+0.5}s;
              "></span>
              <div style="
                position:relative;
                width:${isHQ ? 14 : 10}px;height:${isHQ ? 14 : 10}px;
                background:${color};
                border-radius:50%;
                border:2px solid rgba(255,255,255,0.85);
                box-shadow:0 0 12px 4px ${glow},0 0 24px 8px ${glow.replace('0.8','0.3')};
                z-index:10;
              "></div>
            </div>`,
          iconSize: [isHQ ? 20 : 14, isHQ ? 20 : 14],
          iconAnchor: [isHQ ? 10 : 7, isHQ ? 10 : 7],
        })

        // Popup
        const popup = L.popup({
          className: 'upnoun-popup',
          offset: [0, -8],
          closeButton: false,
          maxWidth: 180,
        }).setContent(`
          <div style="background:rgba(6,13,26,0.97);border:1px solid ${color}55;border-radius:12px;padding:10px 14px;font-family:inherit;min-width:160px;">
            <p style="color:#fff;font-weight:700;font-size:13px;margin:0 0 2px;">${office.city}</p>
            <p style="color:#94a3b8;font-size:10px;margin:0 0 2px;">${office.state}</p>
            <p style="color:${color};font-size:11px;margin:0 0 6px;">${office.country} · ${office.type}</p>
            <div style="border-top:1px solid ${color}30;padding-top:6px;margin-top:2px;">
              <p style="color:#94a3b8;font-size:10px;margin:0;">Agents deployed</p>
              <p style="color:#fff;font-weight:700;font-size:14px;margin:0;">${office.agents}</p>
            </div>
          </div>
        `)

        L.marker([office.lat, office.lng], { icon })
          .addTo(map)
          .bindPopup(popup)
          .on('click', function () { this.openPopup() })
      })

      // Draw animated connection lines from HQ to all offices
      const hq = offices[0]
      const lineTimers = []
      offices.slice(1).forEach((office, i) => {
        setTimeout(() => {
          if (!instanceRef.current) return
          const line = L.polyline(
            [[hq.lat, hq.lng], [office.lat, office.lng]],
            { color: 'rgba(99,102,241,0.4)', weight: 1.5, dashArray: '6 6', dashOffset: '0' }
          ).addTo(instanceRef.current)

          let offset = 0
          const timer = setInterval(() => {
            offset = (offset + 1) % 12
            line.setStyle({ dashOffset: String(offset) })
          }, 60)
          lineTimers.push(timer)
        }, 800 + i * 200)
      })
      map._lineTimers = lineTimers
    }

    init()

    return () => {
      if (instanceRef.current) {
        const timers = instanceRef.current._lineTimers || []
        timers.forEach(clearInterval)
        instanceRef.current.remove()
        instanceRef.current = null
      }
    }
  }, [])

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
}

export default function GlobalMap() {
  return (
    <section className="section-padding relative overflow-hidden">
      <style>{`
        @keyframes ping {
          75%,100% { transform:scale(2.5); opacity:0; }
        }
        .upnoun-popup .leaflet-popup-content-wrapper,
        .upnoun-popup .leaflet-popup-tip-container { display:none !important; }
        .upnoun-popup .leaflet-popup-content { margin:0 !important; }
        .leaflet-control-zoom {
          border: 1px solid rgba(99,102,241,0.3) !important;
          border-radius: 10px !important;
          overflow: hidden;
        }
        .leaflet-control-zoom a {
          background: rgba(6,13,26,0.9) !important;
          color: #a5b4fc !important;
          border-bottom: 1px solid rgba(99,102,241,0.2) !important;
          width: 32px !important;
          height: 32px !important;
          line-height: 32px !important;
          font-size: 16px !important;
        }
        .leaflet-control-zoom a:hover { background: rgba(99,102,241,0.3) !important; color:#fff !important; }
        .leaflet-tile-pane { filter: brightness(0.95); }
      `}</style>

      <div className="container-max">
        <ScrollReveal className="text-center mb-16">
          <span className="badge mb-4 inline-flex">Global Presence</span>
          <h2 className="section-title mb-5">
            Delivering Excellence
            <br />
            <span className="gradient-text">Around the World</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            With delivery centers across 6 continents and 15,000+ agents,
            UpNoun provides truly follow-the-sun support coverage.
            <span className="block text-xs text-slate-500 mt-2">🖱️ Scroll to zoom · Click pins to see details</span>
          </p>
        </ScrollReveal>

        {/* Live Map */}
        <div className="glass-card overflow-hidden relative" style={{ height: '480px', borderRadius: '1rem' }}>
          <LiveMap />

          {/* Legend overlay */}
          <div className="absolute bottom-4 left-4 z-[1000] flex flex-col gap-1.5 bg-black/70 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
            {[
              { color: pinColors.HQ,       label: 'Headquarters — Jabalpur' },
              { color: pinColors.Delivery, label: 'Delivery Center' },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2 text-xs text-slate-300">
                <div className="w-2.5 h-2.5 rounded-full border border-white/40 flex-shrink-0"
                  style={{ background: color, boxShadow: `0 0 6px 2px ${color}99` }} />
                {label}
              </div>
            ))}
          </div>

          {/* Office count badge */}
          <div className="absolute top-4 right-4 z-[1000] bg-black/70 backdrop-blur-sm border border-indigo-500/30 rounded-xl px-4 py-2 text-center">
            <p className="text-white font-bold text-lg font-heading leading-none">9</p>
            <p className="text-slate-400 text-xs">Global Offices</p>
          </div>
        </div>

        {/* Region stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {regions.map((r, i) => (
            <ScrollReveal key={r.name} delay={i * 0.1}>
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}
                className={`glass-card p-6 text-center bg-gradient-to-br ${r.color} border ${r.border} cursor-default`}>
                <p className="text-4xl mb-3">{r.flag}</p>
                <p className="text-white font-heading font-bold text-lg mb-1">{r.name}</p>
                <p className="text-3xl font-extrabold gradient-text font-heading leading-none">{r.agents}</p>
                <p className="text-slate-500 text-xs mt-2">Dedicated agents</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
