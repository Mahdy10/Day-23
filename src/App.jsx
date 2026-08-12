import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import SingleProduct from './SingleProduct';
import NewProduct from './NewProduct';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<SingleProduct />} />
        <Route path="/add" element={<NewProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;