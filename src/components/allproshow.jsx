import img from '../image/men.webp'
import '../static/Allpro.css'

const seclefttwocart = ({full}) => {

    let {title,price,image} = full;


    return (
        <div className='sec-two-cart'>
            <div className='all-pro'>
                <div className='sec-left-2-1'> <img src={image} width="200px" height="200px" /> </div>
                <div className='sec-left-2-2'>
                    <p className='pro-name'>{title}</p>
                    <p className='pro-pri'>Price : {price} <span>Rs / INR</span></p>
                    <div className='sec-left-2-2-inr'>
                        <a href='#view'>View Details</a>
                        <a href='#addcart'> Add To Cart </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default seclefttwocart
