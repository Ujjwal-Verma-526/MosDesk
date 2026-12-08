import { useState } from 'react'

/**
 * A figure cropped from Pytel's book, served from public/book/<file>.png.
 * The images are copyrighted. The user decided (2026-12-06) to commit them to this public repo
 * anyway, because diagrams are central to Mechanics of Solids. Each figure must cite its book
 * figure number. If a file is missing the component says so instead of showing a broken image.
 */
export function BookFigure({ file, alt }: { file: string; alt: string }) {
  const [missing, setMissing] = useState(false)
  if (missing) {
    return (
      <div className="p-6 text-center text-sm text-muted" role="note">
        The book figure “{alt}” is not installed on this copy of the app (public/book/{file}.png).
      </div>
    )
  }
  return (
    <div className="flex justify-center rounded-lg bg-white p-3">
      <img
        src={`${import.meta.env.BASE_URL}book/${file}.png`}
        alt={alt}
        loading="eager"
        decoding="async"
        onError={() => setMissing(true)}
        className="h-auto max-h-[520px] w-auto max-w-full"
      />
    </div>
  )
}
