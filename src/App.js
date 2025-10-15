import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval = null;
    
    if (isRunning) {
      interval = setInterval(() => {
        setCount(prevCount => prevCount + 1);
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleRestart = () => {
    setCount(0);
    setIsRunning(true);
  };

  return (
    <div className="App">
      <div className="counter-container">
        <h1>Counter App</h1>
        <div className="counter-display">{count}</div>
        <div className="button-container">
          <button 
            className={`button ${!isRunning ? 'active' : ''}`} 
            onClick={handlePause}
            disabled={!isRunning}
          >
            Pause
          </button>
          <button 
            className="button" 
            onClick={handleRestart}
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
