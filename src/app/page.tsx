import HeroButton from '@/components/HeroButton'
import HeroSection from '@/components/HeroSection'
import ShopByCategories from '@/components/ShopByCategories'
import React from 'react'

function Home() {
  return (
    <div className='bg-[#e8ebec]'>
      <HeroSection title='Welcom To E-Shop' subTitle='Explore an exclusive collection of products at unbeatable prices.' imageUrl='Home-Hero-IMG.avif'/>
      {/* Shop By Categories */}
      <ShopByCategories/>
    {/* Explore Our Top Brands */}
    <HeroButton/>
    </div>
  )
}

export default Home
