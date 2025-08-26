import React from 'react'
import '../static/navbody.css'
import { Link, useNavigate } from 'react-router-dom'

const Navbody = () => {
    return (
        <div className='nav-sec2'>
            <div className='nav-sec2-sec1'>
                <div className='sea-pro'>
                    <input type='text' placeholder='Search Product' />
                    <span><i className="fa-brands fa-searchengin"></i></span>
                </div>
            </div>
            <div className='nav-sec2-sec2'>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/Accessories">Accessories</Link></li>
                    <li><Link to="/Cloth">Clothes</Link></li>
                    <li><Link to="Men">Men</Link></li>
                    <li><Link to="/Women">Women</Link></li>
                    <li><Link to="/Kit">Kits</Link></li>
                    <li>Pages</li>
                </ul>
            </div>
            <div className='nav-sec2-sec3'>
                <p>Carts  <span><i className="fa-solid fa-cart-arrow-down"></i></span></p>
            </div>
        </div>
    )
}

export default Navbody
