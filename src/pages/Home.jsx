import React from "react";
import FeaturedBooks from "../components/FeaturedBooks";

export function Home() {
    return (
        <div>
            <h1>Welcome to the Online Bookstore</h1>
            <h2>Featured Books</h2>
            <FeaturedBooks />
        </div>
    );
}