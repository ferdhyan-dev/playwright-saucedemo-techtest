import { test, expect } from '@playwright/test';
import { expectSuccessJsonResponse, getJsonBody, expectUserSchema } from '../../../helpers/apiHelper';
import { ClientRequest, request } from 'node:http';

const baseUrl = 'https://jsonplaceholder.typicode.com';

test.describe('Get User dengan Id berhasil', {tag: '@allApiTesting'}, () => {
  test('Get User dengan Id berhasil', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users/1`);

    // Status code validation
    // expect(response.status()).toBe(200);
    // expect(response.ok()).toBeTruthy();

    // console.log(response.headers());

    // Header validation
    // expect(response.headers()['content-type']).toContain('application/json');

    await expectSuccessJsonResponse(response);

    const responseBody = await response.json();

    // Response body validation
    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Leanne Graham');
    expect(responseBody.username).toBeTruthy();
    expect(responseBody.email).toContain('@');

    expect(responseBody.address.city).toBeTruthy();
    expect(responseBody.company.name).toBeTruthy();

    // Simple schema validation
    expect(typeof responseBody.id).toBe('number');
    expect(typeof responseBody.name).toBe('string');
    expect(typeof responseBody.username).toBe('string');
    expect(typeof responseBody.email).toBe('string');
    expect(typeof responseBody.address).toBe('object');
    expect(typeof responseBody.company).toBe('object');
  });

  test('Menampilkan isi Users', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users`);

    // Status code validation
    // expect(response.status()).toBe(200);
    // expect(response.ok()).toBeTruthy();

    // Header validation
    // expect(response.headers()['content-type']).toContain('application/json');

    await expectSuccessJsonResponse(response);

    // const responseBody = await response.json();
    const responseBody = await getJsonBody(response);

    // Response body validation
    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);
    expect(responseBody.length).toBe(10);

    // Validate first user data
    expect(responseBody[9].id).toBe(10);
    expect(responseBody[9].name).toBe('Clementina DuBuque');
    expect(responseBody[9].email).toContain('@');

    // Simple schema validation for all users
    for (const user of responseBody) {
      expect(typeof user.id).toBe('number');
      expect(typeof user.name).toBe('string');
      expect(typeof user.username).toBe('string');
      expect(typeof user.email).toBe('string');
      expect(typeof user.address).toBe('object');
      expect(typeof user.company).toBe('object');
    }
  });

  test('should return empty object when user id does not exist', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users/999`);

    // Negative test
    expect(response.status()).toBe(404);

    const responseBody = await response.json();

    expect(responseBody).toEqual({});
  });

  test('belajar post api 1', async ({ request }) => {
    const response = await request.post('https://api.restful-api.dev/objects',
    {
      headers: {
        // 'x-api-key':
        'Content-Type': "application/json",

      },
     data: {
      name: 'Apple MacBook Pro 16',
      data: {
        year: 2019,
        price: 1849.99,
        'CPU model': 'Intel Core i9',
        'Hard disk size': '1 TB',
      },
     },

    
    });
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('Response body:', JSON.stringify(responseBody, null, 2));
    // console.log(JSON.stringify(responseBody, null, 2));

    expect(responseBody.id).toBeTruthy()
    expect(responseBody.name).toBe('Apple MacBook Pro 16');
    expect(typeof responseBody.data.year).toBe('number')
    expect(typeof responseBody.data.price).toBe('number')
    expect(typeof responseBody.data['CPU model']).toBe('string')
    expect(typeof responseBody.data['Hard disk size']).toBe('string')

  })
  
});