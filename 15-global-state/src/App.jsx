import ReduxCart from './redux/ReduxCart.jsx';
import ZustandCart from './zustand/ZustandCart.jsx';

export default function App() {
  return (
    <main>
      <h1>One cart, two libraries</h1>
      <ZustandCart />
      <ReduxCart />
    </main>
  );
}
