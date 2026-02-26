import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import cart from './assets/images/cart.jpg'; 
import { useSelector, useDispatch } from 'react-redux';
import { toogleStatusTab } from '../stores/cart';
import './Header.css'; // Import external CSS

const Header = () => {
  const [totalQuantity, setTotalQuantity] = useState(0);
  const carts = useSelector(store => store.cart.items);
  const dispatch = useDispatch();

  useEffect(() => {
    let total = 0;
    carts.forEach(item => total += item.quantity);
    setTotalQuantity(total);
  }, [carts]);

  const handleOpenTabCart = () => {
    dispatch(toogleStatusTab());
  };

  return (
    <header className="header">
      <Link to="/" className="home-link">Home.</Link>
      <div className="cart-container" onClick={handleOpenTabCart}>
        <img src={cart} alt="Cart" className="cart-icon" />
        <span className="cart-count">{totalQuantity}</span>
      </div>
    </header>
  );
};

export default Header;