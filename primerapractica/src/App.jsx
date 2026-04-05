import { useState } from 'react';
import Dashboard from './components/dash/pages/Dasboard';
import PersonManager from './components/dash/pages/PersonManager';

import './App.css';

function App() {
  const [currentView,] = useState('persons'); // 'tasks' o 'persons'

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className='bg-white shadow-xl shadow-blue-800'>
        <div className='max-w-6xl mx-auto px-6 py-4 flex justify-center items-center'>
          <div className='flex items-center gap-4'>
            <img src="public/imagenes/pokebola.png" alt="Logo" className='h-10 w-auto' />
            <h1 className='text-yellow-400 text-2xl font-black tracking-wider uppercase'
                style={{
                  textShadow: '-2px -2px 0 #1D4ED8, 2px -2px 0 #1D4ED8, -2px 2px 0 #1D4ED8, 2px 2px 0 #1D4ED8'
                }}>
              Agendario Pokemon
            </h1>
             <img src="public/imagenes/pokebola.png" alt="Logo" className='h-10 w-auto' />
          </div>
        </div>
      </nav>

       <main className="py-8">
         {currentView === 'tasks' ? <Dashboard /> : <PersonManager />}
       </main>
    </div>
  );
}

export default App;

