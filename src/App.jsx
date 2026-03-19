import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

function App() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();              
  const [num, setNum] = useState(0);             

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>{count}</h1>
      
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+1</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-1</button>
      
      <div style={{ marginTop: '20px' }}>
        <input 
          type="number" 
          value={num} 
          onChange={(e) => setNum(Number(e.target.value))} 
        />
        <button onClick={() => dispatch({ type: "ADD_NUMBER", payload: num })}>
          + число
        </button>
      </div>
    </div>
  );
}

export default App;