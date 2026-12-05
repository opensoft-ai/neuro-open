import { open } from 'node:fs/promises'

export type EdfInfo = { channels: number; durationSec: number }

export async function readEdfHeader(path: string): Promise<EdfInfo | null> {
  const file = await open(path, 'r')
  try {
    const head = Buffer.alloc(256)
    const { bytesRead } = await file.read(head, 0, 256, 0)
    if (bytesRead < 256) return null
    const field = (start: number, length: number) =>
      head.toString('latin1', start, start + length).trim()

    const headerBytes = Number(field(184, 8))
    const records = Number(field(236, 8))
    const recordSec = Number(field(244, 8))
    const signals = Number(field(252, 4))
    const valid =
      field(0, 8) === '0' &&
      Number.isInteger(signals) &&
      signals > 0 &&
      headerBytes === 256 * (signals + 1) &&
      records > 0 &&
      recordSec > 0
    if (!valid) return null

    const labels = Buffer.alloc(16 * signals)
    await file.read(labels, 0, labels.length, 256)
    const annotations = Array.from({ length: signals }, (_, i) =>
      labels.toString('latin1', i * 16, i * 16 + 16).trim()
    ).filter((label) => label === 'EDF Annotations').length

    return { channels: signals - annotations, durationSec: records * recordSec }
  } finally {
    await file.close()
  }
}

export function formatDuration(totalSec: number) {
  const sec = Math.round(totalSec)
  if (sec < 60) return `${sec} s`
  const hours = Math.floor(sec / 3600)
  const minutes = Math.round((sec % 3600) / 60)
  if (!hours) return `${minutes} min`
  return minutes ? `${hours} h ${minutes} min` : `${hours} h`
}
