import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { categories } from '../src/data/landing.js'

const lessons = JSON.parse(await readFile(new URL('../src/data/lessons.json', import.meta.url), 'utf8'))

test('chaque compétence possède une leçon', () => {
  assert.deepEqual(Object.keys(lessons), categories.flatMap(category => category.skills))
})

test('chaque leçon contient trois étapes et une vidéo MP4', async () => {
  for (const [index, steps] of Object.values(lessons).entries()) {
    assert.equal(steps.length, 3)
    assert.ok(steps.every(([title, body]) => title && body))
    const path = new URL(`../public/lessons/${String(index + 1).padStart(2, '0')}.mp4`, import.meta.url)
    assert.ok((await stat(path)).size > 1000)
    const bytes = await readFile(path)
    assert.equal(bytes.toString('ascii', 4, 8), 'ftyp')
  }
})
