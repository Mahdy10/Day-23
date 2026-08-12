import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function NewProduct() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newProduct = {
      title: title,
      description: description,
      price: price
    };

    fetch('https://fakestoreapi.com/products', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newProduct)
    })
      .then(res => res.json())
      .then(json => {
        console.log(json);
        navigate('/');
      });
  }

  return (
    <div className="store-container">
      <nav className="form-nav">
        <Link to="/" className="back-btn"> Back to Products</Link>
      </nav>
      <div className="form-wrapper">
        <h2>add new product</h2>
        <form onSubmit={handleSubmit} className="store-form">
          <div className="form-group">
            <label>product title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
            />
          </div>
          <div className="form-group">
            <label>product description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>price</label>
            <input 
              type="number" 
              step="0.01" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)} 
            />
          </div>
          <button type="submit" className="submit-btn">create new product</button>
        </form>
      </div>
    </div>
  );
}