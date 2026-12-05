import { spawn } from 'node:child_process'
import type { DevServer } from '@adonisjs/assembler'

const OPENERS: Record<string, [string, string[]]> = {
  win32: ['cmd', ['/c', 'start', '']],
  darwin: ['open', []],
}

let opened = false

export default function openBrowser(_: DevServer, { host, port }: { host: string; port: number }) {
  if (opened || process.env.CI || process.env.NO_OPEN) return
  opened = true
  const url = `http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`
  const [command, args] = OPENERS[process.platform] ?? ['xdg-open', []]
  spawn(command, [...args, url], { stdio: 'ignore', detached: true })
    .on('error', () => {})
    .unref()
}
