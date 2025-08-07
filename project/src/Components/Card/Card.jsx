import React from 'react'
import './Card.css'

const Card = ({prodCat,productName,productPrice,productDesc,image}) => {
  return (
    <div className='Card'>
        <div className='topSection'>
            <img src={image}>
            </img>

        </div>
        <div className='prodSection'>
            <h2>{productName}</h2>
            <h2>{productPrice}</h2>
            <p>{productDesc}</p>
            <button className='button'>Add to cart</button>

        </div>
    </div>
  )
}
export default Card
