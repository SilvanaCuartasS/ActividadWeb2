import { useEffect, useState } from "react";
import './index.css'; 

const Card = () => {
    const [counter, setCounter] = useState(0);
    const [color, setColor] = useState("#ffffffff");

    
    useEffect(() => {
        const colors = ["#025918", "#8C030E", "#020873", "#0FC2C0", "#7F66D9"];
        let index = counter;
        if (index >= colors.length) {
            index = index % colors.length;
        }
        
        setColor(colors[index]);
        
    }, [counter]);


    return(
        <div className="card" style={{backgroundColor: color}}>
        <h3>Color Counter ✨</h3>
        <p>You change <b>{counter}</b> times </p>
        <button onClick={() => setCounter(counter + 1)}>Other Color </button>
        </div>
    )
}
 export default Card;