import React from 'react';
import Card1 from './components/Card1';
import Card1Data from './Data/Card1Data';
import Card2 from './components/Card2';
import Navbar from './pages/Navbar';
import Hero from './pages/Hero';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Footer from './pages/Footer';


const App = () => {
  return (
    <div className='flex justify-center items-center flex-col'>
     
     <Navbar/>
     <Hero/>
     <Page1/>
     <Page2/>
     <Footer/>
    </div>
  );
};

export default App;
