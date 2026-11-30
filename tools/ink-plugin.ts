import type { Plugin } from 'vite'
import { Compiler } from 'inkjs/full'

// Compile during development/build; ship only the Ink player to the browser.
export function inkPlugin(): Plugin {
  return {
    name: 'highschoolagain-ink',
    transform(source, id) {
      if (!id.endsWith('.ink')) return
      const compiler = new Compiler(source)
      const story = compiler.Compile()
      if (compiler.errors.length) this.error(`${id}: ${compiler.errors.join('\n')}`)
      for (const warning of compiler.warnings) this.warn(`${id}: ${warning}`)
      return { code: `export default ${story.ToJson()};`, map: null }
    },
  }
}
