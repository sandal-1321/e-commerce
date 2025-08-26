import React, { useEffect, useState } from 'react'
import '../static/proshow.css'
import Sigcart from '../components/Sincart.jsx'


const showall = (produ) => {

   let allpro = produ.produ


    return (
        <div>
            <div className='pro-main-show'>
                <div className='pro-all-name'>
                    <p>Category : {produ.name}</p>
                </div>
                <div className='pro-all-show'>
                    <Sigcart product={allpro} />
                </div>
            </div>
        </div>
    )
}

export default showall
