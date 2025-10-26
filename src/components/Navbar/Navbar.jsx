import React from 'react';
import navImg from '../../assets/logo.png';
import dollarImg from '../../assets/dollar 1.png';

const Navbar = ({ availableBalance }) => {
  return (
    <div>
      <div className="navbar max-w-11/12 mx-auto">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">
            <img className="w-[60px] h-[60px]" src={navImg} alt="" />
          </a>
        </div>
        <div className="flex items-center">
          <span>{availableBalance}</span>
          <span className="mr-2 ml-1">Coin</span>
          <img src={dollarImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
