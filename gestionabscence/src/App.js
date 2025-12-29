import './App.css';
import Authentification from './components/authentification';
import { Routes, Route, Router } from 'react-router-dom';
import Home from './components/Home';

function App() {
  return (
   <div className="App">
     
      <Routes>
        <Route path="/" element={<Authentification />} />
        <Route path="/home" element={<Home/>} />
      </Routes>
    
    </div>

  );

}

export default App;
