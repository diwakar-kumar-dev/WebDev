import React, { useState } from 'react'

function Counter() {
    let [value, setvalue] = useState(0);

    let count = 0;

    function increment() {
        // count ++;
        setvalue(value++);
      

       

    }

    function decrement() {
        // count --;
        setvalue(value--);
    }
    return (
        <div>
            <h1>Counter</h1>

            <button ono={increment}>+</button>

            <p>{value}</p>

            <button onClick={decrement}>-</button>
        </div>
    )
}

export default Counter