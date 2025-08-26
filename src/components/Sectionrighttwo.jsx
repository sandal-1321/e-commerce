import '../static/sectrighttwo.css'
import bran from '../file/brand.json'

const Sectionrighttwo = () => {


  return (
    <div className="sec-rig-two-main">
       <div className="sec-rig-two-1">
            <div className='sec-rig-two-2'><p>New Arravel Brands</p></div>
            <div className='sec-rig-two-3'>
                {bran.map((bra,ind)=>{
                  return(
                    <div key={ind} className='sec-rig-two-4'>
                      <div className='rig-in-bname'><p>{bra.name}</p></div>
                      <div className='rig-in-img'><img src={bra.img} width="50%" height="100%"/></div>
                    </div>
                  )
                })}
            </div>
       </div>
    </div>
  )
}

export default Sectionrighttwo
