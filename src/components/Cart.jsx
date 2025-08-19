import React, { useState, useContext, useEffect } from 'react'
import Footer from './Footer.jsx'
import Nav from './Nav.jsx'
import './Cart.css'
import { CartContext } from '../context/CartContext.jsx'
import Item from './Item.jsx'

function Cart() {
  const { myCart } = useContext(CartContext)

  // Calculate the total number of items and total price
  const totalItems = myCart.reduce((total, item) => total + item.quantity, 0);
  const totalBill = myCart.reduce((total, item) => total + (item.prod.price * item.quantity), 0);

  return (
    <>
      <Nav cart={true} />
      <h1 className='item-heading'>Items</h1>
      <div className='cart-container'>
        <div className='cart-items-list'>
          {
            myCart && myCart.length > 0 ? myCart.map((item, id) => {
              return <Item prod={item.prod} quant={item.quantity} key={id} />
            }) : <p className='no-items'>No items in the cart</p>
          }
        </div>
        
        {/* Bill Section */}
        {myCart && myCart.length > 0 && (
          <div className='bill-section'>
            <div className='bill-details'>
              <div className='total-items'>Total ({totalItems} items):</div>
              <div className='total-price'>₹ {totalBill}</div>
            </div>
            <button className='checkout-button'>Checkout</button>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default Cart