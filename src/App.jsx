import { useState } from 'react'
import './App.css'
import Dessert from './components/Dessert'
import desserts from './data.json'
import Cart from './components/Cart'
import { OrderConfirmed } from './components/Icons'

function App() {
  const [dessertsData, setDessertsData] = useState(desserts.map((dessert) => {
    return { ...dessert, quantity: 0 }
  }))
  const [orderConfirmed, setOrderConfirmed] = useState(false)

  const changeQuantity = (dessert, changeAmount) => {
    setDessertsData((currentDesserts) => currentDesserts.map((currentDessert) =>
      currentDessert.name === dessert.name
        ? { ...currentDessert, quantity: Math.max(0, currentDessert.quantity + changeAmount) }
        : currentDessert
    ))
  }

  const startNewOrder = () => {
    setDessertsData((currentDesserts) => currentDesserts.map((dessert) => ({ ...dessert, quantity: 0 })))
    setOrderConfirmed(false)
  }


  return (
    <>
      <section className='outer-wrapper'>
        <section className='desserts-list-section'>
          <h1>Desserts</h1>
          <div className='dessert-listings'>
            {dessertsData.map((currentDessert) => {
              return <Dessert key={currentDessert.name} dessert={currentDessert} changeQuantity={changeQuantity} />
            })}
          </div>
        </section>
        <section className='cart-section'> 
          <Cart desserts={dessertsData} changeQuantity={changeQuantity} onConfirm={() => setOrderConfirmed(true)} />
        </section>
      </section>
      {orderConfirmed && <div className="confirmation-backdrop">
        <section className="confirmation-dialog" role="dialog" aria-modal="true" aria-labelledby="confirmation-title">
          <OrderConfirmed />
          <h2 id="confirmation-title">Order Confirmed</h2>
          <p>We hope you enjoy your food!</p>
          <ul className="confirmation-items">
            {dessertsData.filter((dessert) => dessert.quantity > 0).map((dessert) => <li key={dessert.name}>
              <img src={`https://res.cloudinary.com/dc2c49xov/desserts/${dessert.images.thumbnail}`} alt="" />
              <div><strong>{dessert.name}</strong><p>{dessert.quantity}x @ ${dessert.price.toFixed(2)}</p></div>
              <strong>${(dessert.quantity * dessert.price).toFixed(2)}</strong>
            </li>)}
          </ul>
          <button className="confirm-order-btn" onClick={startNewOrder}>Start New Order</button>
        </section>
      </div>}
    </>
  )
}

export default App
