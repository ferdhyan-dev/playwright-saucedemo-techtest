import { expect, APIResponse } from '@playwright/test';

export async function expectSuccessJsonResponse(response: APIResponse) {
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/json');
}

export async function getJsonBody(response: APIResponse) {
  return await response.json();
}

export function expectUserSchema(user: any) {
  expect(typeof user.id).toBe('number');
  expect(typeof user.name).toBe('string');
  expect(typeof user.username).toBe('string');
  expect(typeof user.email).toBe('string');
  expect(typeof user.address).toBe('object');
  expect(typeof user.company).toBe('object');
}