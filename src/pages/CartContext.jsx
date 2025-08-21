import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

// Provider component
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (book) => {
        setCartItems((prev) => [...prev, book]);
    };

    const removeFromCart = (bookId) => {
        setCartItems((prev) => prev.filter((book) => book.id !== bookId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}