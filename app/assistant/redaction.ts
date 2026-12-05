const CPF = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g
const PHONE = /(?:\+?55[\s-]?)?(?:\(\d{2}\)|\b\d{2})[\s-]?9?\d{4}[\s-]?\d{4}\b/g
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => `${part[0].toUpperCase()}.`)
    .join(' ')

const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function redactor(names: string[]) {
  const variants = new Map<string, string>()
  for (const name of names) {
    const words = name.trim().split(/\s+/)
    if (words.length < 2) continue
    variants.set(words.join(' ').toLowerCase(), initials(words.join(' ')))
    variants.set(words.slice(0, 2).join(' ').toLowerCase(), initials(words.join(' ')))
  }
  const list = [...variants.keys()].sort((a, b) => b.length - a.length)
  const pattern = list.length
    ? new RegExp(`(?<!\\p{L})(${list.map(escapeRegex).join('|')})(?!\\p{L})`, 'giu')
    : null

  return (text: string) => {
    const out = text.replace(EMAIL, '[email]').replace(CPF, '[CPF]').replace(PHONE, '[telefone]')
    return pattern
      ? out.replace(pattern, (match) => variants.get(match.toLowerCase()) ?? match)
      : out
  }
}
