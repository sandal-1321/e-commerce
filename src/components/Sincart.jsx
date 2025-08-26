
import not from '../image/404.webp'
import '../static/sigcart.css'

const Sincart = (product) => {

    let allprod  = product.product;

    return (
        <div className='sig-main'>
            {allprod.map((pro) => {
                return (
                    <>
                        <div className='pro-cart-show'>
                            <div className='pro-cart-show-img'>
                                <img src={pro.images[0]} />
                            </div>
                            <div className='pro-cart-show-conten'>
                                <p>{pro.title}</p>
                                <p>Price : {pro.price} $ </p>
                                <div className='pro-main-btn'>
                                    <button className='pro-cart-btn'><a href='#view'></a>View Product</button>
                                    <button className='pro-cart-btn'> Add TO Cart </button>
                                </div>
                            </div>
                        </div>
                    </>
                )
            })}
        </div>
    )
}

export default Sincart
