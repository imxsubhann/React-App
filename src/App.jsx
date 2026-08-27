import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="hero">
        <h1>🚀 My React App</h1>
        <p className="subtitle">A simple static React app, ready for GitHub Pages</p>
      </header>

      <main className="card">
        <p>You've clicked the button <strong>{count}</strong> times</p>
        <button onClick={() => setCount((c) => c + 1)}>
          Click me
        </button>
        <button className="secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </main>

      <footer>
        <p>Edit <code>src/App.jsx</code> and save to see changes.</p>
      </footer>
    </div>
  )
}

export default App
