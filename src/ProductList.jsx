import React, { useState, useEffect } from 'react';
import './ProductList.css';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from './CartSlice';
import { Link } from 'react-router-dom';
import { getAllPlants } from './Services/plantServices';

function ProductList() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [plantsArray, setPlantsArray] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllPlants()
      .then((data) => {
        const grouped = data.reduce((acc, plant) => {
          const existing = acc.find(
            (g) => g.category === plant.category
          );

          if (existing) {
            existing.plants.push(plant);
          } else {
            acc.push({
              category: plant.category,
              plants: [plant],
            });
          }

          return acc;
        }, []);

        setPlantsArray(grouped);

        if (grouped.length > 0) {
          setSelectedCategory(grouped[0].category);
        }

        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load plants.');
        setLoading(false);
      });
  }, []);

  // Toggle Add/Remove Cart
  const handleAddToCart = (plant) => {
    const exists = cart.items.some(
      (item) => item.name === plant.name
    );

    if (exists) {
      dispatch(removeItem(plant));
    } else {
      dispatch(addItem(plant));
    }
  };

  if (loading)
    return (
      <p style={{ textAlign: 'center', marginTop: '2rem' }}>
        Loading plants...
      </p>
    );

  if (error)
    return (
      <p style={{ textAlign: 'center', color: 'red' }}>
        {error}
      </p>
    );

  const activeSection = plantsArray.find(
    (section) => section.category === selectedCategory
  );

  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="tag_home_link">
          <div className="luxury">
            <img
              src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
              alt="logo"
            />
            <span
              style={{ cursor: 'pointer', color: 'white', fontSize: '17px' }}
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('username');
                window.location.href = '/login';
              }}
            >
              Logout
            </span>
            <div>
              <h3>Paradise Nursery</h3>
              <i>Where Green Meets Serenity</i>
            </div>
          </div>
        </Link>

        <div className="ul">
          <Link to="/products">Plants</Link>

          <Link to="/cart">
            <div className="cart">
              🛒
              <span className="cart_quantity_count">
                {cart.numOfItems}
              </span>
            </div>
          </Link>
        </div>
      </nav>

      {/* Category Dropdown */}
      <div className="category-dropdown-container">
        <label
          htmlFor="category-select"
          className="category-label"
        >
          Browse Category:
        </label>

        <select
          id="category-select"
          className="category-dropdown"
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
        >
          {plantsArray.map((section) => (
            <option
              key={section.category}
              value={section.category}
            >
              {section.category}
            </option>
          ))}
        </select>
      </div>

      {/* Products */}
      {activeSection && (
        <div className="product-grid">
          <h2 className="plant_heading">
            {activeSection.category}
          </h2>

          <div className="product-list">
            {activeSection.plants.map((plant, index) => {
              const isInCart = cart.items.some(
                (item) => item.name === plant.name
              );

              return (
                <div className="product-card" key={index}>
                  <h3 className="product-title">
                    {plant.name}
                  </h3>

                  <img
                    className="product-image"
                    src={plant.image_url}
                    alt={plant.name}
                  />

                  <p className="product-price">
                    {plant.cost}
                  </p>

                  <p>{plant.description}</p>

                  <button
                    className={`product-button ${isInCart ? 'added-to-cart' : ''
                      }`}
                    onClick={() =>
                      handleAddToCart(plant)
                    }
                  >
                    {isInCart
                      ? 'Remove from Cart'
                      : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList;