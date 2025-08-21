import React from "react";

export const BookCard = ({ book, addToCart }) => {

    return (
        <div>
            <h2>{book.title}</h2>
            <p>Author Id: {book.author_id}</p>
            <p>Pages: {book.pages}</p>
            <p>Release Date: {book.releaseDate}</p>
            <button onClick={() => addToCart(book)}>Add to Cart</button>
        </div>
    )
}