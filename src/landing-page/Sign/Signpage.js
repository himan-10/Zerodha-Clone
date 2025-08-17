import React from 'react'
import Loginsec from './Loginsec'
import { InvestmentOption } from './InvestmentOption'
import AccountType from './AccountType'
import Demataccount from './Demataccount'
import { Dbenifts } from './Dbenifts'
import OpenAccoout from './OpenAccoout'

const Signpage = () => {
  return (
    <div >

      <Loginsec />
      <InvestmentOption />
      <Demataccount />
      <AccountType />
      <Dbenifts />
      <OpenAccoout />

    </div>

  )
}

export default Signpage
