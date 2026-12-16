import { api } from './api';
it('sends an optional DELETE body with its JSON content type', async () => {
  const fetch = vi.fn(
    async () => new Response(JSON.stringify({ success: true, data: null }), { status: 200 }),
  );
  vi.stubGlobal('fetch', fetch);
  await api.delete('/products', { ids: ['one', 'two'] });
  expect(fetch).toHaveBeenLastCalledWith(
    '/api/v1/products',
    expect.objectContaining({
      method: 'DELETE',
      body: '{"ids":["one","two"]}',
      headers: { 'Content-Type': 'application/json' },
    }),
  );
  await api.delete('/products/one');
  expect(fetch).toHaveBeenLastCalledWith(
    '/api/v1/products/one',
    expect.objectContaining({ body: undefined, headers: {} }),
  );
});
