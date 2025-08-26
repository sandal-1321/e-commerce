import mfmlogo from '../image/MFM_logo.png'
import '../static/nbar.css'

const Nbar = () => {
  return (
    <div className='nav-sec1'>
      <div className='nav-sec1-sec1'>
        <div className='faq'>FAQs</div>
        <div className='hel'>Help</div>
        <div className='sup'>Support</div>
      </div>
      <div className='nav-sec1-sec2'>
        <a href='#tab'><img src={mfmlogo} width="80px" height="60px" alt='MFM_logo' /></a>
        <h1>Manha E-Shop & Gadgets</h1>
      </div>
      <div className='nav-sec1-sec3'>
        <p>LogIn</p>
        <span ><i className="fa-solid fa-right-to-bracket"></i></span>
      </div>
    </div>
  )
}

export default Nbar
    