import React, { useState } from 'react';
import Product from './Product';
import CartSummary from './CartSummary';
import Navbar from './components/Navbar';

function App() {
  const [count, setCart] = useState([]);

  return (
    <div>
      <h1>Shopping Cart</h1>
      <Navbar cartCount = {cart.length} />
      <Product count={count} setCount={setCount} />
      <CartSummary count={count} />
    </div>
  );
}

export default App;
