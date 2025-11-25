import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((p) => p + 1);
  };

  const decrement = () => {
    setCount((p) => p - 1);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div>current count: {count}</div>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
        }}
      >
        <button onClick={decrement}>decrement</button>
        <button onClick={increment}>increment</button>
      </div>
    </div>
  );
};

export default Counter;
