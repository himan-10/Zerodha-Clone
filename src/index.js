import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Router } from 'react-router-dom';
import './index.css';

import Homepage from './landing-page/Home/Homepage';

import AboutPage from './landing-page/About/AboutPage';
import ProductPage from './landing-page/Products/ProductPage';
import PricingPage from './landing-page/Pricing/PricingPage';
import SupportPage from './landing-page/support/SupportPage';
import Footer from './landing-page/Footer';
import Notfound from './landing-page/Notfound/Notfound';
import Navebar from './landing-page/Navebar';
import Signpage from './landing-page/Sign/Signpage';
import Darkmode from './landing-page/darkmode/Darkmode';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
     <BrowserRouter>
     <Navebar/>
          <Routes>

               <Route path='/Home' element={<Homepage/>} />
               <Route path='/Sign' element={<Signpage/>}/>
               <Route path='/About' element={<AboutPage />} />
               <Route path='/Product' element={<ProductPage />} />
               <Route path='/Pricing' element={<PricingPage />} />
               <Route path='/Support' element={<SupportPage/>} />
               <Route path='*' element={<Notfound/>}/>
               <Route path='/darkmode' element ={<Darkmode/>}/>
             
          </Routes>
            <Footer/>
     </BrowserRouter>
);


