import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="store-container">Loading...</div>;

  return (
    <div className="store-container">
      <nav className="detail-nav">
        <Link to="/" className="back-btn"> Back to Products</Link>
      </nav>
      
      <div className="detail-card">
        <div className="detail-img-container">
          <img src={product.image} alt={product.title} className="detail-img" />
        </div>
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <div className="detail-divider"></div>
          <h3>About this item</h3>
          <p className="detail-desc">{product.description}</p>
          <button className="buy-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}