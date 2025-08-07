import React from 'react'
import Card from '../../Card/Card';
import Top from "../../../assets/images/Top.webp"
const Female = () => {
    const female=[
        {
            prodCat:"Female",
            productName:"top",
            productPrice:"Rs: 1000",
            productDesc:"Soft, cotton",
            image: Top

        }
    ];
  return (
    <div className='Female'>{female.map((item)=>(<Card{...item}/>))}
    </div>
  )
}
export default Female