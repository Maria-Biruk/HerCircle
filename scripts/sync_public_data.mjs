/**
 * Copies data/*.json into public/data/ for static serving by Vite.
 * Source of truth remains data/. Run after any data change (before validate/build).
 */
import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'data')
const dest = join(root, 'public', 'data')

rmSync(dest, { recursive: true, force: true })
mkdirSync(dest, { recursive: true })
cpSync(src, dest, { recursive: true })

console.log('Synced data/ → public/data/')
