import { useState } from "react";
import Counter from "./Counter";
import RandomNumber from "./RandomNumber";
import "./index.css";

function App() {

  const [selectedcomponent, setselectedcomponent] = useState("");
  const [state,setstate ] = useState(true)

  return (
    <div className="app-container">

      <button onClick={()=>{setstate(true);setselectedcomponent("")}}>Dashboard</button>


        {state && (<div className="dashboard_comp"><h2>Select a component from the Dashboard</h2>
          <button
          onClick={() => {setselectedcomponent("counter");setstate(false)}}
        >
          Counter
        </button>

        <button
          onClick={() => {setselectedcomponent("random");setstate(false)}}
        >
          Random Number Generator
        </button></div>
          
        )}

        
      <div className="main-content">

        {selectedcomponent === "counter" && <Counter />}

        {selectedcomponent === "random" && <RandomNumber />}

      </div>

      
    </div>
  );
}

export default App;