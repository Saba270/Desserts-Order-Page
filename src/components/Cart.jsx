import { CarbonNeutral, RemoveItem, EmptyCart } from "./Icons"
import PropTypes from 'prop-types'

const Cart = ({ desserts, changeQuantity, onConfirm }) => {
    const cartItems = desserts.filter((dessert) => {
        return dessert.quantity > 0;
    })

    let finalPrice = 0;
    cartItems.forEach(item => {
        finalPrice += item.quantity * item.price
    });

    return (
        <div className="cart">
            <h2>Your Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})</h2>
            {cartItems.length === 0 ? <section className='empty-cart'>
                <EmptyCart />
                <p>Your added items will apper here</p>
            </section>
                :
                <>
                    <section className='cart-items-list'>
                        <p></p>
                        <ul>
                            {cartItems.map((item) => {
                                return (
                                    <li className="cart-item" key={item.name}>
                                        <p className="item-name">{item.name}</p>
                                        <p><span className="item-quantity">{item.quantity}x</span>
                                            <span className="item-price">@ ${item.price.toFixed(2)}</span>
                                            <span className="item-sum">${(item.quantity * item.price).toFixed(2)}</span></p>
                                        <button className="remove-btn" onClick={() => { changeQuantity(item, -item.quantity) }}><RemoveItem /></button>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>
                    <section className="final-order-section">
                        <p>Order Total <span>${finalPrice.toFixed(2)}</span></p>
                        <figure>
                            <p><CarbonNeutral />&nbsp;  This is a &nbsp;<b> carbon-neutral</b> &nbsp;delivery</p>
                        </figure>
                        <button className="confirm-order-btn" onClick={onConfirm}>Confirm Order</button>
                    </section>
                </>
            }


        </div>
    )
}

export default Cart

Cart.propTypes = {
    desserts: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        quantity: PropTypes.number.isRequired,
    })).isRequired,
    changeQuantity: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
}
