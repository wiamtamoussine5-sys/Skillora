import test from 'node:test'
import assert from 'node:assert/strict'
import { filterCatalog, normalizeSearch } from '../src/utils/catalog.js'

const catalog = [
  { name: 'Développement Web', skills: ['React', 'HTML'] },
  { name: 'Photographie', skills: ['Portrait'] },
]

test('la recherche ignore les accents et la casse', () => {
  assert.equal(normalizeSearch('DÉVELOPPEMENT'), 'developpement')
  assert.equal(filterCatalog(catalog, '', 'developpement').length, 1)
})

test('la recherche porte aussi sur les compétences', () => {
  assert.equal(filterCatalog(catalog, '', ' react ')[0].name, 'Développement Web')
})

test('la catégorie et la recherche sont combinées', () => {
  assert.equal(filterCatalog(catalog, 'Photographie', 'React').length, 0)
  assert.equal(filterCatalog(catalog, 'Photographie', '').length, 1)
})
