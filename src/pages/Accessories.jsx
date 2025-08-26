import React, { useEffect, useState } from 'react'
import Showpage from '../page-all/showall.jsx'
import Filter from '../components/filter.jsx'
import '../static/show.css'
import axios from 'axios'

const Accessories = () => {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("https://api.escuelajs.co/api/v1/products")
      .then(response => {
        setCart(response.data);
      })
  }, []);


    let clothesProducts = cart.filter(
      (p) => p.category.name === "Electronics"
    );

    console.log(clothesProducts)

    return (
      <div>
        <div className='main-sec-acc'>
          <div className='all-pro-fil'>
            <Filter />
          </div>
          <div className='all-pro-view'>
            <Showpage produ = {clothesProducts} name="Accessories"/>
          </div>
        </div>
      </div>
    )
  }

  export default Accessories
