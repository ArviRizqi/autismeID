import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Tombol bulat "i" yang membuka panel info mengambang (gaya "Alur pemrosesan" dan "Batasan" di halaman Eksperimen AI).
 * Tertutup saat Escape ditekan atau saat mengeklik di luar panel.
 */
export function InfoToggle({ label, title, children }: { label: string; title?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex min-h-touch items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-small font-semibold',
          open ? 'border-primary bg-primary text-white' : 'border-line-input bg-transparent text-primary',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex h-5 w-5 items-center justify-center rounded-full text-[0.75rem] font-bold',
            open ? 'bg-white text-primary' : 'bg-primary text-white',
          )}
        >
          i
        </span>
        {label}
      </button>
      {open && (
        <div
          id={id}
          role="dialog"
          aria-label={title ?? label}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-20 w-[min(26rem,calc(100vw-3.5rem))] rounded-lg border border-line bg-surface p-5 text-small shadow-[0_12px_32px_rgba(30,40,38,0.18)]"
        >
          <h3 className="mb-3 text-h4">{title ?? label}</h3>
          {children}
        </div>
      )}
    </div>
  )
}
