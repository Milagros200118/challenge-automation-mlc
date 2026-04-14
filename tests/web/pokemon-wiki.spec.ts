import fs from 'fs';
import path from 'path';
import { test, expect } from '../../src/fixtures/base-test';
import { readPokemonRows } from '../../src/utils/xlsx-reader';
import { env } from '../../src/config/env';
import { URLS } from '../../src/config/urls';

const rows = readPokemonRows();

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

for (const row of rows) {
  test(`Wikipedia | ${row.name}`, async ({ page, request }) => {
    const pokemonName = capitalize(row.name);

    await page.goto(`${URLS.wikipedia}/${pokemonName}`, {
      waitUntil: 'domcontentloaded',
    });

    await expect(page).toHaveTitle(new RegExp(pokemonName, 'i'));
    await expect(page.locator('#firstHeading')).toHaveText(
      new RegExp(`^${pokemonName}$`, 'i')
    );

    const caption = page.locator('.infobox-caption').first();
    await expect(caption).toBeVisible();

    const captionText = (await caption.textContent())?.trim() ?? '';
    const artistMatch = captionText.match(/artwork by (.+)$/i);
    const artist = artistMatch?.[1] ?? captionText;

    console.log(`Quién realizó el dibujo: ${artist}`);

    const image = page.locator('.infobox img').first();
    const imageSrc = await image.getAttribute('src');

    expect(imageSrc).toBeTruthy();

    const imageUrl = imageSrc!.startsWith('http')
      ? imageSrc!
      : `https:${imageSrc}`;

    const imageResponse = await request.get(imageUrl);

    expect(imageResponse.ok()).toBeTruthy();
    expect(imageResponse.headers()['content-type']).toMatch(/^image\//i);

    fs.mkdirSync(env.imagesDir, { recursive: true });

    const extension = imageResponse.headers()['content-type']?.includes('png')
      ? 'png'
      : 'jpg';

    const filePath = path.join(env.imagesDir, `${row.name}.${extension}`);
    const imageBuffer = await imageResponse.body();

    fs.writeFileSync(filePath, imageBuffer);

    const stats = fs.statSync(filePath);

    expect(stats.size).toBeGreaterThan(0);
    expect(stats.size).toBeLessThan(500000);
  });
}