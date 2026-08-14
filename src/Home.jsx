import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from './components/Button';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="store-container">
      <header className="store-header">
        <div className="header-titles">
          <h1>Discover Products</h1>
          <p>Explore our latest collection</p>
        </div>
        <Link to="/add" className="add-btn">+ Add Product</Link>
      </header>

      <div className="product-grid">
        {products.map(product => (
          <Link to={`/product/${product.id}`} key={product.id} className="product-card">
            <div className="product-img-wrapper">
              <img src={product.image} alt={product.title} className="product-img" />
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3 className="product-title">{product.title}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
              
              <Button variant="details" className="view-details-btn">
                View Details
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}