import React from 'react'
import Card from '../../Card/Card';
import Shirt1 from "../../../assets/images/Shirt1.jpg"
import Top from "../../../assets/images/Top.webp"
const Allproducts = () => {
    const all=[
        {
            prodCat:"Mens",
            productName:"Classicshirt",
            productPrice:"Rs: 1000",
            productDesc:"Soft, cotton",
            image: Shirt1

        },
         {
            prodCat:"Female",
            productName:"Tops",
            productPrice:"Rs: 1000",
            productDesc:"Soft, cotton",
            image: Top

        }
    ];
  return (
    <div className='Allproducts'>{all.map((item)=>(<Card{...item}/>))}
    </div>
  )
}
export default Allproducts
