import React, { useContext } from "react";
import { CartContext } from './CartContext'

export function Cart() {
    const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

    const totalAmount = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <div>
            <h3>Your Cart</h3>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul>
                        {cartItems.map((item) => (
                            <li key={item.id}>
                                {item.title} - ${item.price}
                                <button onClick={() => removeFromCart(item.id)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                    <h4>Total: ${totalAmount.toFixed(2)}</h4>
                    <button onClick={clearCart}>Clear Cart</button>
                    <button onClick={() => alert("Proceeding to checkout...")}>Checkout</button>
                </div>
            )}
        </div>
    );
}