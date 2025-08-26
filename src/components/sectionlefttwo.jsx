import { useEffect, useState } from 'react'
import '../static/seclefttwo.css'
import img2 from '../image/men.webp'
import axios from 'axios'

const sectionlefttwo = () => {

  const [value, setValue] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(response => {
        setValue(response.data);
      })
  }, []);

  return (
    <div className='sectwoleft-main'>
      <div className='sectwoleft-1'>
        <div className='sectwoleft-name'><p>Hot Sale</p> </div>
        <div className='sectwo-cart'>
          <div className='sec-cart-con'>
                <div className='sec-two-inr'>
                  <div className='sec-img'>
                    <img src={img2} width="150px"></img>
                  </div>
                  <div className='sec-con-box'>
                    <p>Blazer</p>
                    <p>Price : 200 $</p>
                    <button><a href='#vie'>View Details</a></button>
                    <button><a href='#ad'>Add To Cart</a></button>
                  </div>
                </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default sectionlefttwo
