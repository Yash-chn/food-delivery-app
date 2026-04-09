import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/assets';
import "./Header.css";

const Header = () => {
  return (
    <div 
      className="header p-5 mb-4 rounded-3 mt-1"
      style={{ backgroundImage: `url(${assets.header})` }}
    >
        <div className="container-fluid py-5">
            <h1 className='display-5 fw-bold'>Order your Favourite food here...</h1>
            <p className='col-md-8 fs-4'>Discover the best food and drinks in Ahmedabad</p>
            <Link to="/explore" className='btn btn-primary'>Explore</Link>
        </div>
    </div>
  )
}

export default Header;