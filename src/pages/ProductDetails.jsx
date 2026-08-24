// src/pages/ProductDetails.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setProduct(data);
        setError(null);
        setQuantity(1);
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBackToShop = () => {
    navigate('/shop');
  };

  if (loading) {
    return <div className="loading">Loading product details...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>⚠️ {error}</p>
        <button className="btn-back" onClick={handleBackToShop}>
          Back to Shop
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error">
        <p>Product not found</p>
        <button className="btn-back" onClick={handleBackToShop}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="details">
      <img 
        src={product.thumbnail} 
        alt={product.title}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
        }}
      />
      
      <div className="info">
        <h1>{product.title}</h1>
        
        {product.brand && (
          <div className="brand">Brand: {product.brand}</div>
        )}
        
        <div className="category">{product.category}</div>
        
        <p className="desc">{product.description}</p>
        
        <div className="price">${product.price.toFixed(2)}</div>
        
        <div className="rating">⭐ {product.rating.toFixed(1)}</div>
        
        {product.stock !== undefined && (
          <div className="stock">
            {product.stock > 0 
              ? `In stock: ${product.stock} units` 
              : 'Out of stock'}
          </div>
        )}

        {product.stock > 0 && (
          <>
            <div className="qty-selector">
              <button 
                onClick={() => handleQuantityChange(-1)}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="actions">
              <button className="btn-primary" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button className="btn-back" onClick={handleBackToShop}>
                Back to Shop
              </button>
            </div>
          </>
        )}

        {product.stock === 0 && (
          <div className="actions">
            <button className="btn-back" onClick={handleBackToShop}>
              Back to Shop
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;