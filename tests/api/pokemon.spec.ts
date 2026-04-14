import { test, expect } from '../../src/fixtures/base-test';
import { readPokemonRows } from '../../src/utils/xlsx-reader';
import { URLS } from '../../src/config/urls';

const rows = readPokemonRows();

for (const row of rows) {
  for (const searchValue of [String(row.id), row.name]) {
    test(`GET pokemon | ${row.name} | query=${searchValue}`, async ({ request }) => {
      const start = Date.now();
      const response = await request.get(
        `${URLS.pokeApi}/${searchValue}`
      );
      const duration = Date.now() - start;

      expect(response.status()).toBe(200);
      expect(duration).toBeLessThan(10_000);
      expect(response.headers()['content-type']).toContain('application/json');

      const body = await response.json();

      expect(body.id).toBe(row.id);
      expect(body.name).toBe(row.name);

      const actualAbilities = body.abilities
        .map((item: { ability: { name: string } }) => item.ability.name.toLowerCase())
        .sort();

      expect(actualAbilities).toEqual(row.abilities);
    });
  }
}

test('GET pokemon | ID inválido | query=99999', async ({ request }) => {
  const response = await request.get(`${URLS.pokeApi}/99999`);
  expect(response.status()).toBe(404);
});

test('GET pokemon | nombre inválido | query=notapokemon', async ({ request }) => {
  const response = await request.get(`${URLS.pokeApi}/notapokemon`);
  expect(response.status()).toBe(404);
});