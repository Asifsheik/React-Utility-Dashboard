import { useState } from "react";

function Counter() {

    const [num, setnum] = useState(0)
    const [msg, setmsg] = useState("")
    

    return (
        <div className="card">

            <h2>Counter</h2>

            <p className="counter-value">{num}</p>

                {
                msg && <p  className="message">{msg}</p>
                }
           

            <div className="button-container">

                <button onClick={() => {setnum(prev => prev+1),setmsg("")}} className="increment-btn">
                    Increment
                </button>

                <button onClick={() => num == 0 ? setmsg("Minimum limit Reached") : setnum(prev => prev-1)} className="decrement-btn">
                    Decrement
                </button>

                <button onClick={() => {setnum(prev=>prev*0),setmsg("")}} className="reset-btn">
                    Reset
                </button>

            </div>


        </div>
    );
}

export default Counter;