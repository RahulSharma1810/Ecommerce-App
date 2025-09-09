import React,{useState} from 'react'
import Layout from '../../components/Layout'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios'
const Register = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");
  const [answer,setAnswer] = useState("");

  const navigate = useNavigate()

  const handleSubmit =async (e)=>{e.preventDefault();
  try {
    const res = await axios.post('http://localhost:8080/api/v1/auth/register',{name,email,password,phone,address,answer});
    if(res.data.success){
      toast.success(res.data.message)
      navigate('/login');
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
        <div className='Register'> 
            <h1>Register Page</h1>
            <form onSubmit={handleSubmit} className='form'
            >
      <div className="mb-3">
        
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='Enter your name'
          className="form-control"
          id="exampleInputEmail1"
          required
          />
      </div>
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
          type="text"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          placeholder='Enter your Password'
          className="form-control"
          id="exampleInputEmail1"
          required
          />
      </div>

      <div className="mb-3">
        
        <input
          type="text"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          placeholder='Enter your phone'
          className="form-control"
          id="exampleInputPassword1"
          required
        />
      </div>

      <div className="mb-3">
        
        <input
          type="text"
          value={address}
          onChange={(e)=>setAddress(e.target.value)}
          placeholder='Enter your address'
          className="form-control"
          id="exampleInputEmail1"
          required
          />
      </div>
      <div className="mb-3">
        
        <input
          type="text"
          value={answer}
          onChange={(e)=>setAnswer(e.target.value)}
          placeholder='What is your Favourite sports'
          className="form-control"
          id="exampleInputEmail1"
          required
          />
      </div>

      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
        </div>
    </Layout>
  )
}

export default Register