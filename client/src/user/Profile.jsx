import React,{useState,useEffect} from 'react'
import UserMenu from '../components/Layout/UserMenu'
import Layout from '../components/Layout'
import { useAuth } from '../context/Auth'
import axios from 'axios'
import toast from 'react-hot-toast'
const Profile = () => {
    //context
    const [auth,setAuth] = useAuth();
    //state
    const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");
    
    //get user data
    useEffect(() => {
        const {email,name, phone,address} = auth?.user;
        setName(name)
        setPhone(phone)
        setEmail(email)
        setAddress(address)
    },[auth?.user])
// form function
     const handleSubmit =async (e)=>{e.preventDefault();
  try {
    const {data} = await axios.put('http://localhost:8080/api/v1/auth/profile',{
        name,
        email,
        password,
        phone,
        address,});
        if(data?.error){
            toast.error(data?.error)
        }else{
            setAuth({...auth,user:data?.updatedUser})
            let ls = localStorage.getItem("auth")
            ls = JSON.parse(ls)
            ls.user = data.updatedUser;
            localStorage.setItem("auth",JSON.stringify(ls));
            toast.success("Profile Updated Successfully");
        }
        }
    
  catch (error) {
    console.log(error);
    toast.error('Something went wrong')

    
  }
  };
  return (
    <Layout>
        <div className="container-fluid m-3 p-3">
            <div className="row">
                <div className="col-md-3">
                    <UserMenu/>
                </div>
                <div className="col-md-9">
                    <div>
                        <div className='Register'> 
            <h1>USER PROFILE</h1>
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
        
          disabled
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
        
          />
      </div>
     

      <button type="submit" className="btn btn-primary">
        UPDATE
      </button>
    </form>
        </div>
                    </div>
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Profile