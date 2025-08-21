import React, { useEffect , useState} from "react";
import { BookCard } from "./BookCard";
import axios from "axios";

export default function FeaturedBooks() {

    const [featuredBooks, setFeaturedBooks] = useState([]) 
    const [loading, setLoading] = useState(true);


    useEffect(()=>{
        axios
            .get("https://my-json-server.typicode.com/dmitrijt9/book-api-mock/books")
            .then((res) => {
                res.data && setFeaturedBooks(res.data)
                setLoading(false)
            })
            .catch((error) => {
                console.error("Error fetching featured books:", error);
                setLoading(false)
            })
    }, [])

    if (loading) return <p>Loading featured books...</p>;
    return(
        <div>
            <h2>All Featured Books are here</h2>
            <div>
                {
                    featuredBooks.map((book) => 
                    <BookCard key={book.id} book={book} />
                )
                }
            </div>
        </div>
    )
}