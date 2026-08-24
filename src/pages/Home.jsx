// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://dummyjson.com/products?limit=6');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setFeaturedProducts(data.products);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Discover <span>Timeless</span> Style</h1>
        <p>Curated essentials for the modern lifestyle. Quality, comfort, and design.</p>
        <Link to="/shop" className="btn-primary">
          Shop Now
        </Link>
      </section>

      <section className="featured">
        <h2>Featured Products</h2>
        
        {loading && (
          <div className="loading">Loading featured products...</div>
        )}
        
        {error && (
          <div className="error">
            <p>⚠️ {error}</p>
            <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
              Please try refreshing the page.
            </p>
          </div>
        )}
        
        {!loading && !error && featuredProducts.length === 0 && (
          <div className="error">No products available</div>
        )}
        
        {!loading && !error && featuredProducts.length > 0 && (
          <div className="product-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;