import React, { useState, useEffect } from 'react'
import Allproshow from './allproshow.jsx'
import axios from 'axios'
import '../static/Allpro.css'


const allprod = () => {

  const [value, setValue] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(response => {
        setValue(response.data);
      })
  }, []);

  let sli = value.slice(8,20);

  return (
    <div className='all-cat'>
      <div className='all-cat-1'>
        <div className='all-head'> <p>All - Product</p> </div>
        <div className='all-grid'>
          {/* <Allproshow /> */}
          {sli.map((getvalue) => {
            return (
              <Allproshow full={getvalue}/>
            )
          })}
        </div>
        <div className='all-len'>{sli.length>= 12 ? <a href='#id' >View More <span> ....</span></a>:""}</div>
      </div>
    </div>
  )
}

export default allprod
