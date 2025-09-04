
import { useState } from 'react';
import './App.css';

function App() {
   const[secore,setSecore]=useState(0);
   const[dice,setDice]=useState(1);
   const roolDice =() =>{
      const roll = Math.floor(Math.random()*6)+1;
      setDice(roll)
      setSecore(secore+roll);
   }
  return (
    
    <div>
          <h1>Dice Game</h1>
          <p>you Rolled :{dice}</p>
          <p>total Score :{secore}</p>
          <button onClick={roolDice}>Roll Dice</button>
    </div>
   
  );
}

export default App;
