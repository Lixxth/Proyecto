import { useState } from 'react';
import './OnOff.css'; 

export default function OnOff() {
  const [isOn, setIsOn] = useState(false);

  return (
    
    <div className={`pantalla-container ${isOn ? 'on' : 'off'}`}>
      
      <h1>{isOn ? 'MODO CLARO' : 'MODO OSCURO'}</h1>

      <button 
        className="boton-switch" 
        onClick={() => setIsOn(!isOn)}
      >
        {isOn ? 'APAGAR' : 'ENCENDER'}
      </button>

    </div>
  );
}