import logo from './logo.svg';
import {BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Home from  "./pages/home";
import Dashboard from  "./pages/dashboard";
import Product from  "./pages/product";
import Navigation from './components/navigation';
import State from './useState/state';
import Effect from './useEffect/effect';
import Context from './useContext/context';
import Ref from './useRef/ref';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/product" element={<Product />} />
          <Route path="/state" element={<State/>} />
          <Route path="/effect" element={<Effect/>} />
          <Route path="/context" element={<Context/>} />
          <Route path="/ref" element={<Ref/>} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
