import React from 'react'
import logo from "../images/logo.jpeg";

const Header = () => {
  return (
    <div className="bg-gray-100 shadow-md flex flex-col justify-center items-center p-5 gap-1">
      <img
        className="h-20 w-20 bg-blend-multiply object-cover"
        src={logo}
        alt=""
      />
      <h1 className="font-bold text-2xl text-center">
        ग्रामपरिवार
      </h1>
      <p className='text-xl'>बेळकोणी (खु.), ता. बिलोली, जि. नांदेड.</p>
    </div>
  );
}

export default Header
