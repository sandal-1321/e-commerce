import '../static/footer.css'
import logo from '../image/MFM_Logo.png'

const footers = () => {
    return (
        <div className="main-footer">
            <div className="footer-1">
                <div className='footer-2'>
                    <img src={logo} width="100px" height="80px" />
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint, corrupti voluptates quibusdam debitis qui labore?</p>
                    <div className='footer-ine'>
                        <a href='#in'><i class="fa-brands fa-instagram"></i></a>
                        <a href='#fa'><i class="fa-brands fa-facebook"></i></a>
                        <a href='#li'><i class="fa-brands fa-linkedin"></i></a>
                        <a href='#you'><i class="fa-brands fa-youtube"></i></a>
                    </div>
                </div>
                <div className='footer-3'>
                    <div className='foot-3-1'>
                        <h1>Manha E-Shop & Gadgets</h1>
                    </div>
                    <div className='footer-3-iner'>
                        <div className='foot-3-2'>
                            <p>Blog</p>
                            <p>FAQS</p>
                            <p>Contact</p>
                        </div>
                        <div className='foot-3-2'>
                            <p>Log in</p>
                            <p>Order Status</p>
                            <p>Wholesale</p>
                        </div>
                    </div>
                </div>
                <div className='footer-4'>
                    <div className='footer-4-ine'>
                        <h1>Customer Care</h1>
                        <div>
                            <p>Contact Us</p>
                            <p>Track Your Order</p>
                            <p>Bppk An Appointment</p>
                            <p>Credits</p>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default footers
