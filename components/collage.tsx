import aspects from "@/app/photo-aspects.json"

const A = aspects as Record<string, number>
const DESKTOP_W = 860
const DESKTOP_H = 760

// Split images (in order) into up to 3 rows; pick the split that lets the collage render largest.
function bestRows(names: string[]): string[][] {
  let best: { rows: string[][]; score: number } | null = null
  const n = names.length
  for (let mask = 0; mask < 1 << (n - 1); mask++) {
    const rows: string[][] = [[names[0]]]
    for (let i = 1; i < n; i++) {
      if (mask & (1 << (i - 1))) rows.push([names[i]])
      else rows[rows.length - 1].push(names[i])
    }
    if (rows.length > 3) continue
    const k = rows.reduce((s, r) => s + 1 / r.reduce((t, x) => t + A[x], 0), 0)
    const area = (w: number, h: number) => {
      const W = Math.min(w, h / k)
      return (W * W * k) / (w * h)
    }
    const score = area(DESKTOP_W, DESKTOP_H) + area(342, 388) - rows.length * 0.01
    if (!best || score > best.score) best = { rows, score }
  }
  return best!.rows
}

export function Collage({ names, color, label }: { names: string[]; color: string; label: string }) {
  const rows = bestRows(names)
  const k = rows.reduce((s, r) => s + 1 / r.reduce((t, x) => t + A[x], 0), 0)
  let idx = 0
  return (
    <div
      className="mx-auto flex w-full flex-col gap-3 [--hmax:44dvh] lg:[--hmax:85dvh]"
      style={{ width: `min(100%, calc(var(--hmax) / ${k.toFixed(3)}))` }}
    >
      {rows.map((row, r) => (
        <div key={r} className="flex gap-3">
          {row.map((n) => {
            const i = idx++
            return (
              <div
                key={n}
                className="reveal min-w-0"
                style={{ flex: `${A[n]} 1 0%`, animationDelay: `${i * 140}ms` }}
              >
                <div className="floaty" style={{ animationDelay: `${i * -1.3}s` }}>
                  <img
                    src={`/photos/${n}.jpeg`}
                    alt={`${label}, photo ${i + 1}`}
                    loading="lazy"
                    className="block w-full rounded-lg border-2 object-contain transition-transform duration-500 hover:scale-[1.03]"
                    style={{ borderColor: color, aspectRatio: A[n] }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
