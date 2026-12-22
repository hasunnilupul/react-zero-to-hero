import { createStore } from './store.js';

const DELAY_MS = 600; // a real network is never instant

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(body === undefined ? '' : JSON.stringify(body));
}

async function readJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try {
    return raw === '' ? {} : JSON.parse(raw);
  } catch {
    return null;
  }
}

function createHandler() {
  const store = createStore();

  return async function handler(req, res) {
    await sleep(DELAY_MS);

    // req.url has the /api prefix removed by the middleware mount.
    const [, collection, id] = new URL(req.url, 'http://localhost').pathname.split('/');
    if (collection !== 'tasks') return send(res, 404, { message: 'Not found' });

    if (req.method === 'GET' && id === undefined) return send(res, 200, store.list());

    if (req.method === 'GET') {
      const task = store.get(id);
      return task ? send(res, 200, task) : send(res, 404, { message: 'Task not found' });
    }

    if (req.method === 'POST' && id === undefined) {
      const body = await readJson(req);
      const text = typeof body?.text === 'string' ? body.text.trim() : '';
      if (text === '') return send(res, 400, { message: 'text is required' });
      return send(res, 201, store.add(text));
    }

    if (req.method === 'PATCH' && id !== undefined) {
      const current = store.get(id);
      if (current === null) return send(res, 404, { message: 'Task not found' });

      // On purpose: tasks with "fail" in the text can never be updated, so you
      // can watch an optimistic update roll back.
      if (current.text.toLowerCase().includes('fail')) {
        return send(res, 500, { message: 'The server could not save that change.' });
      }

      const body = await readJson(req);
      if (body === null) return send(res, 400, { message: 'Invalid JSON' });
      return send(res, 200, store.update(id, body));
    }

    if (req.method === 'DELETE' && id !== undefined) {
      return store.remove(id) ? send(res, 204) : send(res, 404, { message: 'Task not found' });
    }

    return send(res, 405, { message: 'Method not allowed' });
  };
}

// A Vite plugin: the API runs inside the dev server (and the preview server).
// The data lives in memory, so restarting the server resets it.
export function mockApi() {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use('/api', createHandler());
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api', createHandler());
    },
  };
}
