// src/pages/Shop.jsx
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://dummyjson.com/products');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setProducts(data.products);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>⚠️ {error}</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
          Please try refreshing the page.
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return <div className="error">No products available</div>;
  }

  return (
    <section style={{ margin: '2rem 0' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>All Products</h1>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Shop;