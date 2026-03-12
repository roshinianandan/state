// import React from 'react';

// const CartSummary = ({ count }) => {
//   return (
//     <div>
//       <h2>Items in Cart: {count}</h2>
//     </div>
//   );
// };

// export default CartSummary;

import React from 'react'

const CartSummary = ({cart}) => {

    //Calculate the total price from cart Item
    //reduce() - add all items price together
    //sum - total value
    //price - current product price
    //total - is final amount
    //0 - Initial value of total

  const total = cart.reduce((sum, price) => sum+price, 0);
  return (
    <div>
      <h3>Total Amount: ₹{total}</h3>
    </div>
  )
}

export default CartSummary

