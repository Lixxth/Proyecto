import { useState, useEffect } from "react";

export default function Message() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("El componente se ha montado");
    }, [count]);
    return (
        <div>
            <p>Clicks: {count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    );
}
