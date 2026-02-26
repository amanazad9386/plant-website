import React from 'react';
import './ProductList.css';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import { Link } from 'react-router-dom';



function ProductList() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
       {
  name: "Pothos",
  image: "/Pothos.jpg",
  description: "Produces oxygen at night, improving air quality.",
  cost: "$15"
},
        {
          name: "Spider Plant",
          image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "Filters formaldehyde and xylene from the air.",
          cost: "$12"
        },
        {
          name: "Peace Lily",
          image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
          description: "Removes mold spores and purifies the air.",
          cost: "$18"
        },
        // Add more...
      ]
    },
    // More categories below...
  ];

  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="tag_home_link">
          <div className="luxury">
            <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="logo" />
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
              🛒 <span className="cart_quantity_count">{cart.numOfItems}</span>
            </div>
          </Link>
        </div>
      </nav>

      {plantsArray.map((section, sectionIndex) => (
        <div className="product-grid" key={sectionIndex}>
          <h2 className="plant_heading">{section.category}</h2>
          <div className="product-list">
            {section.plants.map((plant, index) => (
              <div className="product-card" key={index}>
                <h3 className="product-title">{plant.name}</h3>
                <img className="product-image" src={plant.image} alt={plant.name} />
                <p className="product-price">{plant.cost}</p>
                <p>{plant.description}</p>
                {cart.items.some(item => item.name === plant.name) ? (
                  <button className="product-button added-to-cart" disabled>Added to Cart</button>
                ) : (
                  <button className="product-button" onClick={() => handleAddToCart(plant)}>Add to Cart</button>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
