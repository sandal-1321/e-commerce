import '../static/sectionleft.css'
import clo from '../image/dress.png'
import ele from '../image/computer.png'
import sho from '../image/sport-shoe.png'
import men from '../image/shirt.png'
import gir from '../image/wedding-dress.png'
import kit from '../image/abc-block.png'
import hom from '../image/home-appliance.png'
import Seclefttwo from './sectionlefttwo.jsx'


const Sectionleft = () => {
  return (
    <div className="sec-left"> 
      <div className='sec-left-first-post'>
        <div className="sec-left-1"><p>Categories</p></div>
        <div className='sec-left-2'>
          <ul>
            <li><a href='#clo'><span><img src={clo} width="20px" height="20px" /></span>Clothing</a></li>
            <li><a href='#ele'><span><img src={ele} width="20px" height="20px" /></span>Electronics</a></li>
            <li><a href='#'><span><img src={sho} width="20px" height="20px" /></span>Shoes</a></li>
            <li><a href='#'><span><img src={men} width="20px" height="20px" /></span>Men</a></li>
            <li><a href='#'><span><img src={gir} width="20px" height="20px" /></span>Women</a></li>
            <li><a href='#'><span><img src={kit} width="20px" height="20px" /></span>kits</a></li>
            <li><a href='#'><span><img src={hom} width="20px" height="20px" /></span>Home Appliances</a></li>
          </ul>
        </div>
      </div>
 
     {/* Second Cart */}

      <div className='sec-2-rig'>
           <Seclefttwo />
      </div>
    </div>
  )
}

export default Sectionleft
