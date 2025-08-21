import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { BookCard } from "../components/BookCard";
import { CartContext } from "../pages/CartContext";


export function Books() {

    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState([true])
    const addToCart = useContext(addToCart)
    useEffect(() => {
        axios
            .get("https://my-json-server.typicode.com/dmitrijt9/book-api-mock/books")
            .then((res) => {
                setBooks(res.data)
                setLoading(false)
            })
            .catch((errors) => {
                console.log("Error:", errors)
               setLoading(false)
            })
    }, [])

    if(loading) 
        return <p>Loading Book details...</p>

    return(
        <div>
           
            <h3>Books Management</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {books.map((book) => (
                    <BookCard key={book.id} book ={book} addToCart = {addToCart} />
                ))}
            </div>
                
           
        </div>
    )
}