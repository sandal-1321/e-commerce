import '../static/sectionright.css'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Sectwo from './Sectionrighttwo.jsx'


// image
import post1 from '../image/pos1.png'
import post2 from '../image/pos2.png'
import post3 from '../image/pos3.png'
import post4 from '../image/pos4.png'

const Sectionright = () => {


  // image slider
  const settings = {
    speed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    Touch:false,
  };

  return (
    <div className='sec-righ-main'>
      <div className='sec-righ'>
        <Slider {...settings} className='sec-righ-1'>
          <div className='sec-righ-sl1 sl'><img src={post1} width="100%" /></div>
          <div className='sec-righ-sl2 sl'><img src={post2} width="100%" /></div>
          <div className='sec-righ-sl3 sl'><img src={post3} width="100%" /></div>
          <div className='sec-righ-sl4 sl'><img src={post4} width="100%" /></div>
        </Slider>
      </div>
      <div className='sec-2-righ'>
        <Sectwo />
      </div>
    </div>
  )
}

export default Sectionright
