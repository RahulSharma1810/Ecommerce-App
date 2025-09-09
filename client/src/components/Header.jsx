import React from 'react'
import { NavLink, Link} from 'react-router-dom'
import { useAuth } from '../context/Auth'
import useCategory from '../hooks/useContext';
import toast from 'react-hot-toast';
import SearchInput from './Form/SearchInput';
import { useCart } from '../context/Cart';
import {Badge} from 'antd';
const Header = () => {
  const [auth,setAuth] = useAuth();
  const [cart] = useCart();
  const categories = useCategory()
  const handleLogout = () => {
    setAuth({
      ...auth, user:null,token:''
    })
    localStorage.removeItem('auth');
    toast.success("Logout Successfully");
  }
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid nav-bar">
    
    <div className="collapse navbar-collapse " id="navbarTogglerDemo01">
        <Link to="/" >
        <div className='logo'>
        <img src="/a2.png" alt="Logo" 
          className='logoImage'/>
          </div>
        </Link>
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 ">
          <SearchInput/>
        <li className="nav-item">
            <NavLink to="/" className="nav-link active" aria-current="page" href="#">Home</NavLink>
        </li>
        <li className="nav-item dropdown">
  <Link 
    className="nav-link dropdown-toggle" 
    to={"/categories"}
      
    data-bs-toggle="dropdown" 
    
  >
    Categories
  </Link>
  
  <ul className="dropdown-menu">
     <li>

        <Link className="dropdown-item" to={'/categories'}>
        All Categories
        </Link>
        
      </li>
    {categories.map((c) => (
      <li>

        
        <Link className="dropdown-item" to={`/category/${c.slug}`}>
        {c.name}
        </Link>
      </li>
    ))}
    
  </ul>
</li>

        {
          !auth?.user ? (<>
          <li className="nav-item">
          <NavLink to="/register" className="nav-link active" aria-disabled="true">Register</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/login" className="nav-link active" aria-disabled="true">Login</NavLink>
        </li>
          </>) : (
            <><li className="nav-item dropdown">
  <NavLink
    className="nav-link dropdown-toggle"
    href="#"
    role="button"
    data-bs-toggle="dropdown"
    aria-expanded="false"
  >
    {auth?.user?.name}
  </NavLink>
  <ul className="dropdown-menu">
    <li><NavLink to={`/dashboard/${
      auth?.user?.role === 1? "admin" : "user"}`
    } className="dropdown-item" href="#">Dashboard</NavLink></li>
    <li className="dropdown-item">
          <NavLink onClick={handleLogout} to="/login" className="nav-link active dropdown-item" aria-disabled="true">Logout</NavLink>
        </li>
  </ul>
</li>

            
            </>
          )
        }
        
        <li className="nav-item">
      <Badge count={cart?.length} showZero>
      <NavLink to="/cart" className="nav-link active" aria-disabled="true">
          Cart
          </NavLink>
    </Badge>
          
        </li>
      </ul>
      
    </div>
  </div>
</nav>
    </>
  )
}

export default Header