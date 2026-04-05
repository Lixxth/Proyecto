import { useState } from 'react';
import './CounterApp.css';

export default function CounterApp() {
    const [count, setCount] = useState(0);  /*--> Mismo que usa kira en el primer count que nos explica*/
    const [inputValue, setInputValue] = useState(0);

    let mensaje = "";
    let claseMensaje = "";

    if (count > 0) {
        mensaje = "Número positivo";
        claseMensaje = "positivo";
    } else if (count < 0) {
        mensaje = "Número negativo";
        claseMensaje = "negativo";
    } else {
        mensaje = "En cero";
        claseMensaje = "cero";
    }

    return (
        <div className="counter-container">
            <h1>CounterApp</h1>
            <p>sepa como aumentar y decrementar num eros</p>
            <p className={`contador-numero ${claseMensaje}`}>{count}</p>
            <p className={claseMensaje}>{mensaje}</p>

            <div className="botones-principales">
                <button className="btn-sumar" onClick={() => setCount(count + 1)}>Incrementar</button>
                <button className="btn-restar" onClick={() => setCount(count - 1)}>Decrementar</button>
                <button className="btn-reset" onClick={() => setCount(0)}>Reseteo</button>
            </div>

            <div className="input-section">
                <p>Establecer valor inicial:</p>
                <input 
                    className="input-inicial"
                    type="number"  
                    value={inputValue} 
                    onChange={(e) => setInputValue(parseInt(e.target.value) || 0)} 
                />
                <button onClick={() => setCount(inputValue)}>Reiniciar </button>
            </div>
        </div>
    );
}