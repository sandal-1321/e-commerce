import React from 'react'
import Icon from '../file/brand.json'
import '../static/roll.css'

const roundicon = () => {
    return (
        <div className='roll-main'>
            <div className='roll-sc-0'>
                <div className='roll-sc-1'>
                    {Icon.map((icons) => {
                        return (
                            <>
                                <div className='inr-roll'>
                                    <img src={icons.img} />
                                </div>
                            </>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default roundicon
