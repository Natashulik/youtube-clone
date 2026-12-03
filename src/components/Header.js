import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/logo.svg';

function Header() {
  return <div className='header_wrapper'>
    <div className='nav'>
      <img src={logo} alt="logo" className='header_logo' />
      <Link to="/search" className='nav_item'>Поиск</Link>
      <Link to="/favorites" className='nav_item'>Избранное</Link>
    </div>
  </div>
}

export default Header;








