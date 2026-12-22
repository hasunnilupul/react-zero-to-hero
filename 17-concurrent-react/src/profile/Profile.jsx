import { Suspense, use, useState } from 'react';
import { fetchPosts, fetchUser } from '../api.js';

// `use` reads a promise. Until it resolves, the nearest <Suspense> shows its fallback.
function User({ userPromise }) {
  const user = use(userPromise);
  return <h3>{user.name}, {user.role}</h3>;
}

function Posts({ postsPromise }) {
  const posts = use(postsPromise);
  return <ul>{posts.map((post) => <li key={post}>{post}</li>)}</ul>;
}

export default function Profile() {
  const [data, setData] = useState(null);

  // Both requests start here, together. The components only read them.
  const load = () => setData({ user: fetchUser(), posts: fetchPosts() });

  return (
    <section>
      <h2>1. Suspense and use</h2>
      <button type="button" onClick={load}>Load profile</button>
      {data && (
        <Suspense fallback={<p role="status">Loading user…</p>}>
          <User userPromise={data.user} />
          <Suspense fallback={<p role="status">Loading posts…</p>}>
            <Posts postsPromise={data.posts} />
          </Suspense>
        </Suspense>
      )}
    </section>
  );
}
