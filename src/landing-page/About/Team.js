import React from 'react'
import { useState } from 'react';
const Team = () => {
  return (
  
     <div className='container justify-content-center'>
    <div className='row text-center mt-5 mb-5'>
      <div className='col-md-4'>
        <img src='media/image/nithinKamath.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile"  />
        <h4 className=' text-center  mb-3 mt-3  text-muted'>Nikhil Kamath</h4>
        <p className='text-center'>Co-founder & CFO</p>
      </div>
      <div className='col-md-4'>
        <img src='media/image/Kailash.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile" />
          <h4 className=' text-center  mb-3 mt-3 m text-muted'>Dr. Kailash Nadh</h4>
        <p className='text-center'>CTO</p>
      </div>
      <div className='col-md-4'>
        <img src='media/image/Venu.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile" />
          <h4 className=' text-center  mb-3 mt-3  text-muted'>Venu Madhav</h4>
        <p className='text-center'>COO</p>
      </div>

    </div>
      <div className='row text-center mt-5'>
      <div className='col-md-4'>
        <img src='media/image/Hanan.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile" />
          <h4 className=' text-center  mb-3 mt-3  text-muted'>Hanan Delvi</h4>
        <p className='text-center'>CCO</p>
      </div>
      <div className='col-md-4'>
        <img src='media/image/Seema.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile" />
          <h4 className=' text-center  mb-3 mt-3  text-muted'>Seema Patil</h4>
        <p className='text-center'>Director</p>
      </div>
      <div className='col-md-4'>
        <img src='media/image/karthik.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile" />
          <h4 className=' text-center  mb-3 mt-3  text-muted'>Karthik Rangappa</h4>
        <p className='text-center'>Chief of Education</p>
      </div>
      </div>
       <div className='row text-center mt-5'>
      <div className='col-md-4'>
        <img src='media/image/Austin.jpg' className="rounded-circle d-block mx-auto" width="200px" height="200px" alt="Profile" />
          <h4 className=' text-center  mb-3 mt-3  text-muted'>Austin Prakesh</h4>
        <p className='text-center'>Director Strategy</p>
      </div>
     
      </div>
  </div>
  


  )
}

export default Team
