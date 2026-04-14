import { test, expect } from '../../src/fixtures/base-test';
import { URLS } from '../../src/config/urls';

test('POST posts | creates a post', async ({ request }) => {
  const payload = {
    title: 'qa challenge title',
    body: 'qa challenge body',
    userId: 1,
  };

  const response = await request.post(URLS.jsonPlaceholder, { data: payload });

  expect(response.status()).toBe(201);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();

  expect(body.title).toBe(payload.title);
  expect(body.body).toBe(payload.body);
  expect(body.userId).toBe(payload.userId);
  expect(body.id).toBeTruthy();
});

test('POST posts | body vacío | debe retornar 201 con id', async ({ request }) => {
  const response = await request.post(URLS.jsonPlaceholder, { data: {} });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.id).toBeTruthy();
});

test('POST posts | sin userId | debe retornar 201 con id', async ({ request }) => {
  const payload = {
    title: 'post sin userId',
    body: 'body sin userId',
  };

  const response = await request.post(URLS.jsonPlaceholder, { data: payload });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.id).toBeTruthy();
  expect(body.title).toBe(payload.title);
});