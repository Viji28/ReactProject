import './App.css'

import UserApp from './UserApp'
// import { Practice } from './pages/Practice'
import { Books } from './pages/Books'
import { CartProvider } from './pages/CartContext'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Cart } from './pages/Cart'
import { ErrorPage } from './components/ErrorPage'
import { Movie } from './Movie'

function App() {

  return (
    <div>
       {/* <Movie /> */}
       {/* <UserApp /> */}
      {/* <Practice /> */}
      {/* <Books /> */}
     <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie" element={<Movie />} />
          <Route path="/userApp" element={<UserApp />}/>
          {/* <Route path="/practice" element={<Practice />}/> */}
          <Route path="/books" element={<Books />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Router>
     </CartProvider>

      
    </div>
  )
}

export default App
