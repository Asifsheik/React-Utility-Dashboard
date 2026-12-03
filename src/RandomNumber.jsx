import { useState } from "react";

function RandomNumber() {

    const [num,setnum] = useState("No number generated yet")

    return (
    <div className="card">

      <h2>Random Number Generator</h2>

      <p className="random-number">{num}
        
      </p>

      <button className="generate-btn" onClick={()=> setnum(Math.floor(Math.random() * 100) + 1)}>
        Generate Random Number
      </button>
      <button onClick={() => {setnum("Reset Done!")}} className="reset-btn">
                    Reset
                </button>

    </div>
  );
}

export default RandomNumber;