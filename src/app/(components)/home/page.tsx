import AllCategories from '@/app/_components/AllCategory/page'
import MainSlider from '@/app/_components/mainSlider/page'
import Products from '@/app/(components)/products/page'
import React from 'react'

export default function HomeComponent() {
  return (
    <>
    <MainSlider/>
    <AllCategories/>
    <Products/>
    </>
  )
}
