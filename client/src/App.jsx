import {Routes,Route} from 'react-router-dom'


import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Policy from './pages/Policy'
import Pagenotfound from './pages/Pagenotfound'
import Register from './pages/auth/Register'
import {  toast } from 'react-toastify';
import Login from './pages/auth/Login'
import Dashboard from './user/Dashboard'
import PrivateRouter from './Routes/Private'
import ForgotPassword from './pages/auth/ForgotPassword'

import AdminRouter from './Routes/AdminRoute'
import CreateCategory from './pages/admin/CreateCategory'
import CreateProduct from './pages/admin/CreateProduct'
import User from './pages/admin/User'
import AdminDashboard from './pages/admin/adminDashboard'
import Orders from './user/Orders'
import Profile from './user/Profile'
import 'antd/dist/reset.css';
import Products from './pages/admin/Products'
import UpdateProduct from './pages/admin/UpdateProduct'
import Search from './pages/Search'
import ProductDetails from './pages/ProductDetails'
import Categories from './pages/Categories'
import CategoryProduct from './pages/CategoryProduct'
import CartPage from './pages/CartPage'
//import AdminOrders from './pages/admin/AdminOrders'

function App() {
  

  return (
    <>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/categories' element={<Categories/>}/>
        <Route path='/cart' element={<CartPage/>}/>
        <Route path='/category/:slug' element={<CategoryProduct/>}/>
        <Route path='/product/:slug' element={<ProductDetails/>}/>
        <Route path='/search' element={<Search/>}/>
        <Route path='/dashboard' element={<PrivateRouter />}>
          <Route path='user' element={<Dashboard />} />
          <Route path='user/orders' element={<Orders />} />
          <Route path='user/profile' element={<Profile />} />
        </Route>
      <Route path='/dashboard' element={<AdminRouter/>}>
          <Route path='admin' element={<AdminDashboard/>}/>
          <Route path='admin/create-category' element={<CreateCategory/>}/>
          <Route path='admin/create-product' element={<CreateProduct/>}/>
          <Route path='admin/product/:slug' element={<UpdateProduct/>}/>
          <Route path='admin/products' element={<Products/>}/>
          <Route path='admin/user' element={<User/>}/>
          {/*<Route path='admin/orders' element={<AdminOrders/>}/>*/}
          
      </Route>
      <Route path='/register' element={<Register/>}/>
      <Route path='/forgot-password' element={<ForgotPassword/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/policy' element={<Policy/>}/>
      <Route path='*' element={<Pagenotfound/>}/>
    </Routes>
    
      
    </>
  )
}

export default App
