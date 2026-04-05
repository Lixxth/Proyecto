import { useState, useEffect } from "react";
import './Timer.css'; 

export default function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false); 

    
    useEffect(() => {
        console.log("El componente Timer ha sido montado");
        return () => console.log("El componente Timer ha sido des-momtado");
    }, []);


    useEffect(() => {
        let intervalo = null;

        if (isActive) {
            intervalo = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(intervalo);
        }

        return () => {
            clearInterval(intervalo);
            console.log("Limpieza de intervalo ok");
        };
    }, [isActive]); 

    return (
        <div className="timer-container">
            <img 
                src="/imagenes/gatoMontado.jpg" 
                alt="gato" 
                className={isActive ? "gato-animado" : "gato-quieto"} 
            />
            
            <p className="timer-display">{seconds}s</p>

            <div className="controles">
                <button className="btn-start" onClick={() => setIsActive(true)}>Start</button>
                <button className="btn-stop" onClick={() => setIsActive(false)}>Stop</button>
                <button className="btn-reset" onClick={() => { setSeconds(0); setIsActive(false); }}>
                    Reset
                </button>
            </div>
        </div>
    );
}