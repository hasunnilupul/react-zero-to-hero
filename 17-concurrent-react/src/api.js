// A fake server with a delay, so every loading state is visible.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchUser() {
  await wait(400);
  return { name: 'Asha', role: 'Developer' };
}

export async function fetchPosts() {
  await wait(1200);
  return ['Learning Suspense', 'Why I like transitions'];
}

let comments = [{ id: 1, text: 'Great post!' }];

export async function sendComment(text) {
  await wait(1000);
  if (text.toLowerCase().includes('fail')) throw new Error('The server rejected that comment.');
  const comment = { id: Date.now(), text };
  comments = [...comments, comment];
  return comments;
}
