import Counter from '@shared/components/Counter';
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
      <h1>external</h1>
      <div>
        <Counter />
      </div>
    </div>
  );
}

export default App;
