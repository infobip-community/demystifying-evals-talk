// Marp CLI picks this file up automatically (it runs from the repo root).
//
// Emoji: keep Marp's Twemoji pipeline (emoji become <img> tags) but point it at Apple's
// emoji images. Twemoji builds <base>72x72/<codepoint>.png, while Apple's set lives in
// <base>64/<codepoint>.png, so the extra "72x72/" segment is dropped from the output.
//
// The images load from the jsDelivr CDN when the slides are viewed. Apple's emoji artwork
// is copyrighted by Apple Inc. and not licensed for commercial use.
const APPLE_EMOJI = 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@16.0.0/img/apple/64/'

// Twemoji strips the U+FE0F variation selector from file names, but Apple's set keeps it for
// emoji that default to text presentation (e.g. 🛡️ is 1f6e1-fe0f.png, not 1f6e1.png).
// Add the code point here if another emoji renders as a broken image.
const FE0F_EMOJI = ['1f6e1']

export default {
  options: {
    emoji: { twemoji: { base: APPLE_EMOJI, ext: 'png' } },
  },
  engine: ({ marp }) => {
    const render = marp.render.bind(marp)
    marp.render = (...args) => {
      const result = render(...args)
      result.html = result.html.replaceAll(`${APPLE_EMOJI}72x72/`, APPLE_EMOJI)
      for (const cp of FE0F_EMOJI) {
        result.html = result.html.replaceAll(`${APPLE_EMOJI}${cp}.png`, `${APPLE_EMOJI}${cp}-fe0f.png`)
      }
      return result
    }
    return marp
  },
}
