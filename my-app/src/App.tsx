import React from 'react';
import './App.css';
import 'my-stencil/my-component';

export const App = () => {
  const [count, setCount] = React.useState(0);
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <my-component first="A" middle="B" last="C" complex={{text: 'abc' + count}} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
};
