import React from 'react'
import HeroSection from './HeroSection'
import LetfSection from './LetfSection'
import RightSection from './RightSection'
import Universe from './Universe'


const ProductPage = () => {
  return (
    <div>
      <HeroSection />
      <LetfSection
        imageurl="media/image/kite.png"
        productname="Kite"
        productDes="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices"
        tryDemo="#"
        learnMore="#"
        googleplay="#"
        appstore="#"
      />


      <RightSection
        productname="Console"
        productDes="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore="#"
        imageurl="media/image/console.png"
      />
      <LetfSection
        imageurl="media/image/coin.png"
        productname="Coin"
        productDes="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo="#"
        learnMore="#"
        googleplay="#"
        appstore="#"
      />


      <RightSection
        productname="Kite Connect API"
        productDes="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore="#"
        imageurl="media/image/kiteconnect.png"
      />
      <LetfSection
        imageurl="media/image/varsity.png"
        productname="Varsity mobile"
        productDes="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        googleplay="#"
        appstore="#"
      />

      <Universe />

    </div>
  )
}

export default ProductPage