import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

// The default answers. A single test can override them with server.use().
export const server = setupServer(
  http.get('/api/tasks', () =>
    HttpResponse.json([
      { id: '1', title: 'Write tests', completed: false },
      { id: '2', title: 'Drink water', completed: true },
    ]),
  ),
  http.post('/api/tasks', async ({ request }) => {
    const { title } = (await request.json()) as { title: string };
    return HttpResponse.json({ id: '3', title, completed: false }, { status: 201 });
  }),
);
