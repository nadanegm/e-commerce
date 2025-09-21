import { ProductType } from '@/interface/product.interface'
import React from 'react'
import Link from 'next/link'


export default function ProductDetails({product}:{product:ProductType}) {


  return (
    <>
    <div  className='w-[25%]'>
          <div className='border hover:border-green-700 overflow-hidden group border-gray-300 m-5 rounded-md p-4'>
            <Link href={`/products/${product._id}`}>
            <img src={product.imageCover}/>
            <h4 className='text-green-700'>{product.title}</h4>
            <h3 className='text-xl font-medium'>{product.category.name}</h3>
            <div className='flex py-3 flex-wrap items-center justify-between'>
                         <div>
              <span>{product.price} Egp</span>
            </div>
            <div className='flex items-center'>
              <p>{product.ratingsAverage}</p>
              <i className='fas fa-star text-amber-300'></i>
            </div>
            </div>
            </Link>
          </div>
        </div>
    </>
  )
}
