import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { VMark } from './Logo'
import { WORKS } from '../data'

// Rezervë nëse fotoja nuk ngarkohet
function Fallback({ t }) {
  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-navy to-ink">
      <div className="flex flex-col items-center gap-3 text-white/50">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white"><VMark size={38} /></div>
        <span className="font-display text-sm font-bold">{t}</span>
      </div>
    </div>
  )
}

function Img({ src, alt, className, eager }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <Fallback t={alt} />
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} referrerPolicy="no-referrer" onError={() => setFailed(true)} className={className} />
}

// Dritare shfletuesi me domenin e faqes
function Browser({ w, onOpen }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019] shadow-[0_30px_80px_-30px_rgba(139,92,246,0.55)]">
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/60">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span className="truncate">{w.domain}</span>
        </div>
        <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#28c840]">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28c840] opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#28c840]" /></span>
          LIVE
        </span>
      </div>
      <button type="button" onClick={onOpen} aria-label={`Shiko banerët e ${w.t}`} className="group/img relative block w-full overflow-hidden text-left">
        <div className="aspect-[16/9] overflow-hidden">
          <Img src={w.banners?.[0]} alt={w.t} eager className="h-full w-full object-cover object-top transition duration-700 group-hover/img:scale-[1.04]" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover/img:opacity-100" />
        {w.banners?.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white">
            ▦ {w.banners.length} banerë
          </span>
        )}
      </button>
    </div>
  )
}

function Gallery({ work, onClose }) {
  const [i, setI] = useState(0)
  const n = work.banners.length
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n])
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [go, onClose])
  return (
    <div role="dialog" aria-modal="true" aria-label={`Banerët e ${work.t}`} className="fixed inset-0 z-[100] flex flex-col bg-black/95 p-4 sm:p-6" onClick={onClose}>
      <div className="flex items-center justify-between gap-3 text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
        <span className="font-display font-bold">{work.t}<span className="ml-3 font-normal tabular-nums text-white/50">{i + 1} / {n}</span></span>
        <button onClick={onClose} aria-label="Mbyll galerinë" className="rounded-full border border-white/20 px-4 py-1.5 hover:border-cyan/60">Mbyll ✕</button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={(e) => e.stopPropagation()}>
        {n > 1 && <button onClick={() => go(-1)} aria-label="Fotoja e mëparshme" className="absolute left-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-3xl hover:bg-white/20">‹</button>}
        <div key={work.banners[i]} className="h-full w-full max-w-6xl">
          <Img src={work.banners[i]} alt={`${work.t} – baner ${i + 1}`} eager className="h-full w-full rounded-2xl object-contain" />
        </div>
        {n > 1 && <button onClick={() => go(1)} aria-label="Fotoja tjetër" className="absolute right-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-3xl hover:bg-white/20">›</button>}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
          {work.banners.map((b, k) => (
            <button key={b} onClick={() => setI(k)} aria-label={`Baneri ${k + 1}`} className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${k === i ? 'border-cyan' : 'border-transparent opacity-50 hover:opacity-90'}`}>
              <Img src={b} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <a href={work.url} target="_blank" rel="noopener noreferrer" className="btn-primary">Vizito {work.domain} ↗</a>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [open, setOpen] = useState(null)
  return (
    <section id="portofolio" className="section">
      <Reveal>
        <p className="font-display text-sm font-bold tracking-[0.2em] text-cyan">PORTOFOLIO</p>
        <h2 className="mt-3 font-display text-4xl md:text-6xl font-extrabold">PUNËT TONA</h2>
        <p className="mt-4 max-w-xl text-white/60">Dyqane online që i kemi ndërtuar dhe që po shesin tani. Hapi live, shiko banerët dhe provoji vetë.</p>
      </Reveal>

      <div className="mt-16 flex flex-col gap-20 md:gap-28">
        {WORKS.map((w, idx) => (
          <motion.article
            key={w.t}
            initial={{ opacity: 0.4, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className={`lg:col-span-7 ${idx % 2 ? 'lg:order-2' : ''}`}>
              <Browser w={w} onOpen={() => w.banners?.length && setOpen(w)} />
            </div>
            <div className={`min-w-0 lg:col-span-5 ${idx % 2 ? 'lg:order-1' : ''}`}>
              <span className="font-display text-6xl font-extrabold text-white/[0.07] tabular-nums" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
              <p className="-mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">{w.c}</p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl font-extrabold">{w.t}</h3>
              <p className="mt-4 text-white/65 leading-relaxed">{w.d}</p>
              {w.tags && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {w.tags.map((t) => <li key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/75">{t}</li>)}
                </ul>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={w.url} target="_blank" rel="noopener noreferrer" className="btn-primary">Vizito faqen ↗</a>
                {w.banners?.length > 1 && <button type="button" onClick={() => setOpen(w)} className="btn-ghost">Shiko banerët</button>}
              </div>
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-white/45 hover:text-cyan">www.{w.domain}</a>
            </div>
          </motion.article>
        ))}
      </div>

      {open && <Gallery work={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
