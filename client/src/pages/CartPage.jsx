import React,{useState,useEffect, useRef} from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/Auth'
import { useCart } from '../context/Cart'
import { useNavigate } from 'react-router-dom'
import Item from 'antd/es/list/Item'
// import DropIn from 'braintree-web-drop-in-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import dropin from "braintree-web-drop-in";



export default function CartPage() {
  const [auth , setAuth] = useAuth();
  const [cart,setCart] = useCart();
  const [clientToken,setClientToken] = useState("")
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();

   const dropinContainerRef = useRef(null);
  const [dropinInstance, setDropinInstance] = useState(null);

  //get payment gateway token
  const getToken = async (req,res) => {
    try {
      const {data} = await axios.get('http://localhost:8080/api/v1/admin/product/braintree/token')
      setClientToken(data?.clientToken);
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getToken()
  }, [auth?.token]);

  useEffect(() => {
    if (!dropinContainerRef.current) return;

    // Initialize Braintree Drop-in
    dropin.create(
      {
        authorization: clientToken, // Replace with your client token
        container: dropinContainerRef.current,
        
      },
      (err, instance) => {
        if (err) {
          console.error(err);
          return;
        }
        setDropinInstance(instance);
      }
    );
  }, [clientToken]);

  //total price
  const totalPrice = () => {
    try {
      let total = 0
      cart?.map(item => {total= total + item.price})
      return total.toLocaleString("en-US",{
        style:"currency",
        currency:"USD"
      })
    } catch (error) {
      console.log(error)
      
    }
  }

  //delete item
  const removeCartItem = (pid) => {
    try {
      let myCart = [...cart]
      let index = myCart.findIndex(item => item._id === pid)
      myCart.splice(index,1)
      setCart(myCart);
      localStorage.setItem("cart", JSON.stringify(myCart));
    } catch (error) {
      console.log(error);
      
    }
  }

  //handle payments
  const handlePayment = async () => {
    try {
      setLoading(true)
      const {nonce} = await dropinInstance.requestPaymentMethod();
      
      const {data} = await axios.post('http://localhost:8080/api/v1/admin/product/braintree/payment',{
        nonce,cart
      })
      console.log(data)
      setLoading(false)
      localStorage.removeItem('cart')
      setCart([])
      navigate('/dashboard/user/order')
      toast.success('Payment Completed Successfully')
    } catch (error) {
      console.log(error)
      setLoading(false);
      
    }
  };

  return (
    <Layout>
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                  <h1 className='text-center bg-light p-2'>
            {`Hello ${auth?.token && auth?.user?.name}`}
                  </h1>
                  <h4 className='text-center'>
                    {cart?.length
                    ? `Your Have ${cart.length} items in your cart ${
                      auth?.token ? "" :
                      "please login to checkout"
                    }`
                    : "Your Cart is Empty"
                  
                  }
                  </h4>
                </div>
            </div>
            <div className="row">
              
              <div className="col-md-6">
                {cart?.map((p) => (
                  <div key={
                    p._id
                  } className="row card flex-row mb-2">
                    <div className="col-md-4">
                      <img
                    src={`http://localhost:8080/api/v1/admin/product/product-photo/${p._id}`}
                    className="card-img-top bgColor= transparent white"
                    alt={p.name}
                    width={"100px"}
                    height={"100px"}
                  />
                    </div>
                    <div className="col-md-4">
            <p>{p.name}</p>
            <p>{p.description.substring(0,30)}</p>
            <p>Price: {p.price}</p>
            <button className='btn btn-danger' onClick={() => removeCartItem(p._id)}>Remove</button>

                    </div>
                  </div>
                ))}
              </div>
              <div className="col-md-3 text-center">
                <h2>Cart Summary</h2>
                <p>Total | Checkout | Payment</p>
                <hr/>
                <h4>Total : {totalPrice()}</h4>
                {auth?.user?.address ? (
                  <>
                  <div className="mb-3">
                    <h4>Current Address</h4>
                    <h5>{auth?.user?.address}</h5>
                    <button className='btn btn-outline-warning' 
                    onClick={() => navigate('/dashboard/user/profile')}> Update Address</button>
                  </div>
                  </>
                ) : (
                  <div className="mb-3">
                    {
                      auth?.token ? (
                        <button className='btn btn-outline-warning'  
                        onClick={() => navigate('/dashboard/user/profile')}>
                          Update Address
                        </button>
                      ) : (
                  <button className='btn btn-outline-warning' 
                  onClick={() => navigate('/login',{
                    state:"/cart",
                  })}>
                    Please Login for Checkout
                    </button>
                      )
                    }
                  </div>
                )}
                <div className="mt-2">
                {!clientToken || !auth?.token || !cart?.length ? (
                  ""
                ) : (
                  <>
                   <div ref={dropinContainerRef}></div>
     
                    <button
                      className="btn btn-primary"
                      onClick={handlePayment}
                      // disabled={loading || !dropinInstance || !auth?.user?.address}
                    >
                      {loading ? "Processing ...." : "Make Payment"}
                    </button>
                  </>
                )}
              </div>
                
                
                
              </div>
            </div>
        </div>
    </Layout>
  )
}

