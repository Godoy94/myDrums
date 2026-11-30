import { Composer } from './components/Composer.tsx'
import { DrumKit } from './components/DrumKit.tsx'
import { useDrumKit } from './hooks/useDrumKit.ts'

const drumMark = (
  <span
    aria-hidden="true"
    className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-300/10 text-amber-200"
  >
    <svg viewBox="0 0 32 32" className="size-7" fill="none">
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  </span>
)

export default function App() {
  const { activeCodes, playPad, playComposition, announcement } = useDrumKit()

  return (
    <div className="min-h-dvh bg-[#090a0d] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(255,214,80,0.18),transparent_55%),radial-gradient(ellipse_45%_35%_at_100%_100%,rgba(255,255,255,0.05),transparent_50%)] text-white">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="my-auto flex w-full flex-col items-center">
          <header className="mb-5 flex flex-col items-center text-center">
            {drumMark}
            <p className="text-xs font-medium tracking-[0.28em] text-amber-200/80 uppercase">
              Bateria no navegador
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              myDrums
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Nove sons pelo teclado, pelo clique ou pelo toque. Solte a tecla
              para tocar, como na versão anterior.
            </p>
          </header>

          <DrumKit activeCodes={activeCodes} onPlay={playPad} />
          <Composer onPlay={playComposition} />
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </main>
    </div>
  )
}
