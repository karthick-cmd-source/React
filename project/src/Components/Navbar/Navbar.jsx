import React from 'react'
import {Link} from 'react-router-dom'
import './Navbar.css'

 const Navbar = () => {
  return (
    <div className='Navbar'>
        <div className='Links'>
            <Link to="/">Allproducts</Link>
            <Link to="/Mens">Men</Link>
            <Link to="/Female">Female</Link>


        </div>
        
        </div>
  )
}
export default Navbar