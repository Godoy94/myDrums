import { useState, type FormEvent } from 'react'
import { COMPOSITION_STEP_MS } from '../data/pads.ts'

type ComposerProps = {
  onPlay: (song: string) => void
}

export function Composer({ onPlay }: ComposerProps) {
  const [song, setSong] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (song === '') return
    onPlay(song)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 w-full text-left">
      <label htmlFor="composition" className="text-sm font-medium text-zinc-200">
        Composição
      </label>
      <input
        id="composition"
        name="composition"
        value={song}
        onChange={(event) => setSong(event.target.value)}
        placeholder="Faça uma composição..."
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        aria-describedby="composition-help"
        className="mt-2 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-base text-white outline-none placeholder:text-zinc-500 focus-visible:border-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
      />
      <button
        type="submit"
        disabled={song === ''}
        className="mt-3 h-12 w-full cursor-pointer rounded-xl border-2 border-white text-base font-medium text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 disabled:cursor-not-allowed disabled:border-white/30 disabled:text-zinc-400"
      >
        Tocar
      </button>
      <p id="composition-help" className="mt-3 text-sm leading-relaxed text-zinc-400">
        Use as letras Q, W, E, A, S, D, Z, X e C. Cada caractere toca{' '}
        {COMPOSITION_STEP_MS} ms depois do anterior. Espaços e outras letras
        viram pausa. Maiúsculas e minúsculas tocam a mesma tecla.
      </p>
    </form>
  )
}
