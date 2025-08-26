import React, { useState, useEffect } from 'react'
import '../static/boxcart.css'
import axios from 'axios'
import img2 from '../image/abc-block.png'
import Slider from "react-slick";

const boxcart = () => {

    const [value, setValue] = useState([])

    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then((res) => {
                setValue(res.data.slice(0, 9))
            })
            .catch(err => console.error(err))
    }, [])

    const settings = {
        autoplay:true,
        autoplaySpeed: 3500,
        infinite: true,
        speed: 600,
        slidesToShow: 4,
        slidesToScroll: 1,
    };
    return (
        <div className='main-box'>
            <div className='box-sli-1'>
                <div className='box-hea'><p>Special Sale</p></div>
                <Slider {...settings} className='box-sli-2'>
                        {value.map((val) => {
                            return (
                                <div className='ine-box'>
                                    <div className='box-img'>
                                        <img src={val.image} />
                                    </div>
                                    <div className='box-cart-con'>
                                        <p>{val.title}</p>
                                        <p>Price : {val.price} rs</p>
                                        <button><a href='#vie'>View Details</a></button>
                                        <button><a href='#ad'>Add To Cart</a></button>
                                    </div>
                                </div>
                            )
                        })}
                </Slider>
            </div>
        </div>
    );
}

export default boxcart
