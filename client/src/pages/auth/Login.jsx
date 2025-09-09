import React,{useState} from 'react'
import Layout from '../../components/Layout'
import { useNavigate,useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios'
import { useAuth } from '../../context/Auth';

const Login = () => {
    const [email,setEmail] = useState("");
      const [password,setPassword] = useState("");

      const [auth,setAuth] = useAuth();

        const navigate = useNavigate()
        const location = useLocation();

  const handleSubmit =async (e)=>{e.preventDefault();
  try {
    const res = await axios.post('http://localhost:8080/api/v1/auth/login',{email,password});
    if(res.data.success){
      toast.success(res.data.message);
      setAuth({
        ...auth,
        user:res.data.user,
        token: res.data.token,
      });
      localStorage.setItem('auth',JSON.stringify(res.data));
      navigate( "/");
    }else{
      toast.error(res.data.message)
    }
  } catch (error) {
    console.log(error);
    toast.error('Something went wrong')

    
  }
  };
  return (
    <Layout>
      <div className='login-page'>
        <div className='login  '> 
            <h1>LOGIN PAGE</h1>
            <form onSubmit={handleSubmit} className='form'
            >
      <div className="mb-3">
        
        
        
        <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder='Enter your email'
            className="form-control"
            id="exampleInputEmail1"
            required
            />
        </div>
        <div className="mb-3">
            
        <input
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            placeholder='Enter your Password'
            className="form-control"
            id="exampleInputPassword"
            required
            />
        </div>

     
<div className="mb-3">
      <button type="button" className="btn btn-primary"
      onClick={()=>{navigate('/forgot-password')}}>
        Forgot Password
      </button>
      <button type="submit" className="btn btn-primary">
        Login
      </button>
      </div>
    </form>
        </div>
        </div>
    </Layout>
  )
}

export default Login