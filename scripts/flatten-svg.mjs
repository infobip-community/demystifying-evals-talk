// Collapse newlines inside inline <svg>…</svg> blocks of a file, in place.
//
// Injected brand SVGs can span several lines. In the Marp front matter
// (header/footer directives) that breaks the YAML, and Marp then silently drops
// the directives. In the markdown body a blank line would end an HTML block.
import { readFileSync, writeFileSync } from 'node:fs'

const file = process.argv[2]
const src = readFileSync(file, 'utf8')
const out = src.replace(/<svg[\s\S]*?<\/svg>/g, (svg) => svg.replace(/\s*[\r\n]+\s*/g, ' '))
writeFileSync(file, out)
