// src/pages/Cart.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const {
    cart,
    removeItem,
    increaseQty,
    decreaseQty,
    getTotalItems,
    getTotalPrice,
  } = useCart();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Browse our collection and find something you love.</p>
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      
      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img 
            src={item.thumbnail} 
            alt={item.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/70x70?text=No+Image';
            }}
          />
          
          <div className="item-info">
            <span className="name">{item.title}</span>
            <span className="price">${item.price.toFixed(2)} each</span>
            <span>Subtotal: ${(item.price * item.quantity).toFixed(2)}</span>
          </div>
          
          <div className="qty-control">
            <button 
              onClick={() => decreaseQty(item.id)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button 
              onClick={() => increaseQty(item.id)}
              aria-label="Increase quantity"
            >
              +
            </button>
            <button 
              className="remove" 
              onClick={() => removeItem(item.id)}
              aria-label="Remove item"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      
      <div className="cart-summary">
        <p>Total items: {totalItems}</p>
        <p>Total: ${totalPrice.toFixed(2)}</p>
        
        <div style={{ 
          marginTop: '1rem', 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'flex-end' 
        }}>
          <Link to="/shop" className="btn-back">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;