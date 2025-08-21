import React from "react";
import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav>
      <h1>My Books Store</h1>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/books">Books</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
      </ul>
    </nav>
  );
}
