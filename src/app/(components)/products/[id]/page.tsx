import React from 'react'
import ProductDetails from '@/Api/productdetails.api'

export default async function productDetails({params}:{params:{id:string}}) {
  let {id} = await params


let data = await ProductDetails(id)
console.log(data)


  return (
    <div className='container w-[90%] mx-auto my-10'>
      <div className='flex flex-wrap'>
        <div className='w-1/4'>
        <img src={data.imageCover} alt=""/>
        </div>
        <div className='w-3/4'>
        <div className='px-5 h-full flex flex-col justify-between'>
          <div>
            <h1 className='text-3xl font-semibold pb-4'>{data.title}</h1>
          <p className='text-gray-600'>{data.description}</p>
          </div>
          <div>
            <h3 className='text-green-700'>{data.category.name}</h3>
            <div className='flex py-3 flex-wrap items-center justify-between'>
                         <div>
              <span>{data.price} Egp</span>
            </div>
            <div className='flex items-center'>
              <p>{data.ratingsAverage}</p>
              <i className='fas fa-star text-amber-300'></i>
            </div>
            <button className='btn text-white bg-green-700 w-full py-3 rounded-md group-hover:translate-y-[0%] translate-y-[134%] transition-all duration-200'>Add To Cart</button>
          </div>
        </div>
        </div>
      </div>
    </div>
    </div>
  )
}
