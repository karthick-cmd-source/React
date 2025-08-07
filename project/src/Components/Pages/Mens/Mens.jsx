import React from 'react'
import Card from '../../Card/Card';
import Shirt1 from "../../../assets/images/Shirt1.jpg"
const Mens = () => {
    const Mens=[
        {
            prodCat:"Mens",
            productName:"Shirt",
            productPrice:"Rs: 1000",
            productDesc:"Soft, cotton",
            image: Shirt1

        }
    ];
  return (
    <div className='Mens'>{Mens.map((item)=>(<Card{...item}/>))}
    </div>
  )
}
export default Mens