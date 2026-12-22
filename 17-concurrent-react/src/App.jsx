import Comments from './comments/Comments.jsx';
import Profile from './profile/Profile.jsx';
import Search from './search/Search.jsx';
import Tabs from './search/Tabs.jsx';

export default function App() {
  return (
    <main>
      <h1>Concurrent React</h1>
      <Profile />
      <Search />
      <Tabs />
      <Comments />
    </main>
  );
}
