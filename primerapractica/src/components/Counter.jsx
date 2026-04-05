import {useState} from 'react';

export default function Counter() {
    const [count, setCount] = useState(0);
    return(
        <>
        <p>Haz echo click {count} veces</p>
        <button onClick={() => setCount(count + 1)}>Incrementar</button>
        </>
    )
}