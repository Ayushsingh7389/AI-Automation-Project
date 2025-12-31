import { test, expect } from '@playwright/test';

test('API POST Test - Create a Post', async ({ request }) => {
  // 1. Send a POST request to create a new 'post'
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Learning API Testing',
      body: 'I am learning Playwright API automation',
      userId: 1,
    },
  });

  // 2. Log the status - for this API, 201 means Success
  console.log('Response Status:', response.status());
  expect(response.status()).toBe(201);

  // 3. Parse the JSON response
  const responseBody = await response.json();
  console.log('Server Response:', responseBody);

  // 4. Verify the data we sent is in the response
  expect(responseBody.title).toBe('Learning API Testing');
  expect(responseBody).toHaveProperty('id'); 
});

test('API GET Test - Fetch a Post', async ({ request }) => {
  // 1. Send a GET request to read data for post #1
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  // 2. 200 means "OK" (Success for reading data)
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log('Fetched Post Name:', responseBody.title);

  // 3. Verify the ID is 1
  expect(responseBody.id).toBe(1);
});