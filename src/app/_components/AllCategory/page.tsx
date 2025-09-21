import React from 'react';
import getAllCategories from '@/Api/category.api';
import CategorySlider from '../categorySlider/page';

export default async function AllCategories() {
    let data = await getAllCategories()
  return (
    <div><CategorySlider dataList={data}/></div>
  )
}
