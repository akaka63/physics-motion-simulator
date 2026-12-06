import React from 'react';
import { createRoot } from 'react-dom/client';
import { Physics } from './app.jsx';
import './style.css';

function App() {
  return <>
    <main className="wrap">
      <header className="apphead">
        <div className="head-controls">
          <span className="icon" aria-hidden="true">◎</span>
          <a className="source-link" href="https://github.com/akaka63/physics-motion-simulator">GitHub</a>
        </div>
        <div><h1>物理現象シミュレーター</h1><p>条件を変え、落下・放物運動・衝突を観察する。</p></div>
      </header>
      <Physics />
    </main>
    <footer className="wrap footer">入力や進行状況はページの再読み込みでリセットされます。</footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
