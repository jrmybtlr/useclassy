import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createServer, type ViteDevServer } from 'vite'
import useClassy from '../index'

const outputFileName = 'blade.classy.html'

describe('blade dev server', () => {
  let root: string
  let server: ViteDevServer | undefined

  beforeEach(() => {
    root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'useclassy-blade-')))
  })

  afterEach(async () => {
    await server?.close()
    server = undefined
    fs.rmSync(root, { recursive: true, force: true })
  })

  // https://github.com/jrmybtlr/useclassy/issues/58
  it('updates the manifest when a Blade file changes after buildStart', async () => {
    const view = path.join(root, 'welcome.blade.php')
    const manifest = path.join(root, '.classy', outputFileName)
    const readManifest = () => fs.readFileSync(manifest, 'utf-8')
    fs.writeFileSync(view, '<a class:hover="font-bold">Link</a>')

    server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      server: { middlewareMode: true, ws: false },
      plugins: [useClassy({ language: 'blade', outputFileName })],
    })
    // `configureServer` has run by now; this runs `buildStart`, as `listen()` does.
    await server.pluginContainer.buildStart({})
    expect(readManifest()).toContain('hover:font-bold')

    fs.writeFileSync(view, '<a class:hover="underline">Link</a>')
    server.watcher.emit('change', view)

    await vi.waitFor(() => {
      expect(readManifest()).toContain('hover:underline')
      expect(readManifest()).not.toContain('hover:font-bold')
    }, { timeout: 3000 })
  })
})
