// Check that the English and Croatian decks stay structurally in sync.
//
// Prose is translated, everything else must be identical, slide by slide:
// slide count, Marp directives, fenced code blocks, images (including size
// hints), link targets, and the <div> layout. Also checks that every local
// image exists and that each deck declares its own `lang`.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const DECKS = {
  en: 'slides/deck.en.md',
  hr: 'slides/deck.hr.md',
}

const problems = []
const problem = (message) => problems.push(message)

function parse(lang, file) {
  const src = readFileSync(file, 'utf8')
  const frontMatter = src.match(/^---\n([\s\S]*?)\n---\n/)
  if (!frontMatter) {
    problem(`${file}: missing front matter`)
    return { slides: [], frontMatter: [] }
  }

  const frontMatterLines = frontMatter[1].split('\n')
  if (!frontMatterLines.includes(`lang: ${lang}`)) {
    problem(`${file}: front matter must contain "lang: ${lang}"`)
  }

  // Slides are separated by a line of "---" outside code fences.
  const chunks = []
  let current = []
  let inFence = false
  for (const line of src.slice(frontMatter[0].length).split('\n')) {
    if (line.startsWith('```')) inFence = !inFence
    if (!inFence && line === '---') {
      chunks.push(current.join('\n'))
      current = []
    } else {
      current.push(line)
    }
  }
  chunks.push(current.join('\n'))

  const slides = chunks.map((chunk) => {
    const code = chunk.match(/^```[\s\S]*?^```/gm) ?? []
    const prose = chunk.replace(/^```[\s\S]*?^```/gm, '')
    return {
      title: prose.match(/^# (.*)$/m)?.[1] ?? '(no title)',
      directives: [...prose.matchAll(/<!--\s*(_[\w-]+:[^>]*?)\s*-->/g)].map((m) => m[1]),
      code,
      images: [...prose.matchAll(/!\[[^\]]*\]\([^)]*\)/g)].map((m) => m[0]),
      links: [...prose.matchAll(/(?<!!)\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]),
      layout: prose.split('\n').filter((l) => /^<\/?div[^>]*>$/.test(l)),
    }
  })

  // Local images must exist (paths are relative to the deck).
  for (const [i, slide] of slides.entries()) {
    for (const image of slide.images) {
      const target = image.match(/\(([^)]+)\)/)[1]
      if (/^https?:/.test(target)) continue
      if (!existsSync(resolve(dirname(file), target))) {
        problem(`${file}, slide ${i + 1} ("${slide.title}"): image not found: ${target}`)
      }
    }
  }

  return { slides, frontMatter: frontMatterLines.filter((l) => !l.startsWith('lang:')) }
}

const en = parse('en', DECKS.en)
const hr = parse('hr', DECKS.hr)

if (JSON.stringify(en.frontMatter) !== JSON.stringify(hr.frontMatter)) {
  problem('front matter differs between the decks (apart from "lang")')
}

if (en.slides.length !== hr.slides.length) {
  problem(`slide count differs: en has ${en.slides.length}, hr has ${hr.slides.length}`)
}

const KINDS = ['directives', 'code', 'images', 'links', 'layout']
for (let i = 0; i < Math.min(en.slides.length, hr.slides.length); i++) {
  for (const kind of KINDS) {
    const a = en.slides[i][kind]
    const b = hr.slides[i][kind]
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      problem(
        `slide ${i + 1} (en "${en.slides[i].title}" / hr "${hr.slides[i].title}"): ${kind} differ\n` +
          `    en: ${JSON.stringify(a)}\n    hr: ${JSON.stringify(b)}`,
      )
    }
  }
}

if (problems.length > 0) {
  console.error(`Decks are out of sync (${problems.length} problem${problems.length === 1 ? '' : 's'}):\n`)
  for (const p of problems) console.error(`- ${p}`)
  process.exit(1)
}
console.log(`OK: ${en.slides.length} slides, English and Croatian decks are in sync`)
