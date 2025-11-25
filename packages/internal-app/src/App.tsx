import Counter from '@shared/components/Counter';
import FakeComponent from '@external/src/FakeComponent';
import './App.css';

function App() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <h1>internal</h1>
      <div>
        <Counter />
      </div>
      <FakeComponent />
    </div>
  );
}

export default App;
