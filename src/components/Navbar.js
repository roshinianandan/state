import React from 'react'

const Navbar = ({cartCount}) => {
  return (
    <div>
      <h3>Cart Items: {cartCount}</h3>
    </div>
  )
}

export default Navbar
