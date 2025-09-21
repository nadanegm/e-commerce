"use client"
import Link from 'next/link'
import React from 'react'
import { signOut, useSession } from 'next-auth/react'

export default function Navbar() {

    let {data:session,status} = useSession()
    console.log('navbar',session)

    function logOut(){
        signOut({callbackUrl:'/login'})
    }

  return (
    <nav className='bg-gray-200 py-5'>
    <div className='container flex flex-wrap gap-4 justify-center md:justify-between items-center w-[90%] mx-auto'>
        <div className=' text-black'>
            <ul className='flex items-center lg:gap-6 gap-4  text-black'>
                <li  className='text-2xl font-bold'>
                <i className='fa-solid fa-cart-shopping text-green-700'></i>
                <span>FreshCart</span></li>
                <li className='text-black'>
                    <Link href='/home' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Home</Link>
                </li>
                <li className='text-black'>
                    <Link href='/products' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Products</Link>
                </li>
                <li className='text-black'>
                   <Link href='/categories' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Categories</Link>
                </li>
                {session && (
                    <li className='text-black'>
                    <Link href='/cart' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Cart</Link>
                </li>
                )}
                
                <li className='text-black'>
                   <Link href='/brands' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Brands</Link>
                </li>
            </ul>
        </div>
        <div className=' text-black'>
            <ul className='flex flex-wrap item-center lg:gap-6 gap-4'>
                {session ? <>
                    <li><a onClick={()=>logOut()} className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Logout</a></li>
                    <li className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Hi {session?.user?.name}</li>
                </> :
                <>
                    <li>
                <a><i className='fab fa-facebook'></i></a>
                <a><i className='fab fa-twitter'></i></a>
                <a><i className='fab fa-instagram'></i></a>
                <a><i className='fab fa-youtube'></i></a>
            </li>
            <li><Link href='/login' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Login</Link></li>
            <li><Link href='/register' className='hover:text-green-700 transition-colours duration-200 cursor-pointer'>Register</Link></li>
                </>}
            </ul>
        </div>
    </div>
    </nav>
  )
}
