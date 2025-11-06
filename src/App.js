import { useState } from 'react';
import './App.css';


function App() {
const [count, setCount] = useState(0);
const [name, setName] = useState('Youssef Ahmed');

 return (
 
   <div className="App">
      <header className="App-header">

        <h1>Hello {name}</h1>
        <button onClick={() => setName('Ali Mohamed')}>Changer le nom</button>
       <h1>valeur de compteur est {count}</h1>
       <button onClick={() => setCount(count + 1)}>Incrémenter</button>
        <button onClick={() => setCount(count - 1)}>Décrémenter</button>
        <button onClick={() => setCount(1)}>Remise à un</button>  
     </header>
   </div>
 );
}

export default App;