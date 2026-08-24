// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, rating, category, thumbnail } = product;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="product-card">
      <img 
        src={thumbnail} 
        alt={title} 
        loading="lazy"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
        }}
      />
      <div className="info">
        <h3 className="title">{title}</h3>
        <div className="category">{category}</div>
        <div className="price">${price.toFixed(2)}</div>
        <div className="rating">⭐ {rating.toFixed(1)}</div>
        <div className="actions">
          <Link to={`/product/${id}`} className="btn-details">
            View Details
          </Link>
          <button className="btn-add" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;