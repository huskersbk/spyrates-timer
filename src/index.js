import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css';
import Timer from './Timer.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <div className="App">
      <Timer />
    </div>
);
