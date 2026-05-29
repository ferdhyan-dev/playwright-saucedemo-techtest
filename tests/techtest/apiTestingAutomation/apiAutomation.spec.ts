import { test, expect } from '@playwright/test';
import { expectSuccessJsonResponse, expectUserSchema } from '../../../helpers/apiHelper';

const baseUrl = 'https://jsonplaceholder.typicode.com';

test.describe('Get data', {tag: '@allApiTesting'}, () => {
  test('Get User dengan Id berhasil', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users/1`);

    await expectSuccessJsonResponse(response)

    const responseBody = await response.json();

    // Response body validation
    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Leanne Graham');
    expect(responseBody.username).toBeTruthy();
    expect(responseBody.email).toContain('@');

    expect(responseBody.address.city).toBeTruthy();
    expect(responseBody.company.name).toBeTruthy();

    // Validasi tipe data
    expectSuccessJsonResponse(responseBody)
  });

  test('Get semua user berhasil', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users`);

    await expectSuccessJsonResponse(response)

    const responseBody = await response.json();

    // Response body validation
    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);
    expect(responseBody.length).toBe(10);

    // Validate first user data
    expect(responseBody[9].id).toBe(10);
    expect(responseBody[9].name).toBe('Clementina DuBuque');
    expect(responseBody[9].email).toContain('@');

    // Validasi tipe data yang ada di dalam array
    for (const user of responseBody) {
     await expectUserSchema(user)
    }
  });

  test('Get user kosong gagal', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users/999`);

    expect(response.status()).toBe(404);

    const responseBody = await response.json();

    expect(responseBody).toEqual({});
  });
});