import { useState } from "react"





function Guess() {

    const[secretno]=useState(Math.floor(Math.random()*5)+1);
    const[guess,setGuess]=useState("");
    const[message,setMessage]=useState("");

    const checkGuess=()=>{
        if(Number(guess)===secretno){
            setMessage("Correct you guessed Correct");

        }
        else if (Number(guess)!==secretno){
            setMessage("You eneterd no is not in the given range");
        }

        else{
             setMessage("You Guessed Wrong");
        }
        
    }
  return (
    <div>
        
    
        <h1>Guess the Number</h1>
        <p>Guess a Number between 1 and 5</p>
        <input
          type="number"
          value={guess}
          onChange={(e)=> setGuess(e.target.value)}
          placeholder="Enter Your Guess"
        />
        <button onClick={checkGuess} variant="primary">Check</button>
        <p>{message}</p>
        
        
      
    </div>
  )
}

export default Guess
