import React from 'react'
import Award from './Award'
import Herosection from './Herosection'
import Stats from './Stats'
import Pricing from './Pricing'
import Education from './Education'

import Navebar from '../Navebar'
import Footer from '../Footer'
import OpenAccount from '../OpenAccount'


const Homepage = () => {
  return (
  <>
  <Herosection/>
  <Award/>
  <Stats/>
  <Pricing/>
  <Education/>
<OpenAccount/>
  </>
  )
}

export default Homepage