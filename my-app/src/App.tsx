import React from 'react';
import './App.css';
import { MyComponent } from 'component-library-react';

const App = () => {
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <MyComponent />
    </div>
  );
};

export default App;
