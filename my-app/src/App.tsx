import '@lit-labs/ssr-react/enable-lit-ssr.js';

import React from 'react';
import './App.css';
import 'my-components';

const App = () => {
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <my-element />
    </div>
  );
};

export default App;
