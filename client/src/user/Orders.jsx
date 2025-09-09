import React,{useState,useEffect} from 'react'
import Layout from '../components/Layout'
import UserMenu from '../components/Layout/UserMenu'
import moment from 'moment'
import axios from 'axios'
import { useAuth } from '../context/Auth'

import { Copy } from "lucide-react";

const Orders = () => {
    const statusSteps = ["Process", "Shipped", "Arrived", "Delivered"];
  const [orders,setOrders] = useState([])
  const [auth] = useAuth()
  const getOrders = async () => {
    try {
      const {data} = await axios.get(`http://localhost:8080/api/v1/auth/order/${auth.user.email}`);
      setOrders(data)
      
    } catch (error) {
      console.log(error)
      
    }
  }
  useEffect(() => {
   getOrders()
  },[]);
  return (
    <Layout>
        <div className='container-fluid p-3 m-3'>
            <div className='row'>
                <div className='col-md-3'>
                    <UserMenu/>
                </div>
                <div className="col-md-9">
                  <h1 className='text-center'>All Orders</h1>
                {orders.map((order) => (
        <div
          key={order._id}
          className="grid grid-cols-3 gap-6 border rounded-xl shadow-md p-4 mb-6 bg-white"
        >
          {/* LEFT SIDE - Order Info */}
          <div className="col-span-2">
            <div className="mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Order No: {order._id}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(order._id)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Copy size={14} />
                </button>
              </div>
              <p className="font-medium">
                Buyer: {order.buyer?.name} | Status: {order.status}
              </p>
              <p className="text-gray-600 text-sm">
                Placed on: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Products */}
            <table className="w-full text-sm border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-2 py-1">Product</th>
                  <th className="border px-2 py-1">Price</th>
                  <th className="border px-2 py-1">Qty</th>
                  <th className="border px-2 py-1">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.products.map((product) => (
                  <tr key={product._id}>
                    <td className="border px-2 py-1">{product.name}</td>
                    <td className="border px-2 py-1">${product.price}</td>
                    <td className="border px-2 py-1">{product.quantity}</td>
                    <td className="border px-2 py-1">
                      ${product.price * product.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Payment Info */}
            <div className="mt-4 text-sm">
              <p>
                Transaction ID:{" "}
                <span className="font-medium">
                  {order.payment.transaction.id}
                </span>
              </p>
              <p>
                Paid: ${order.payment.transaction.amount} (
                {order.payment.transaction.currencyIsoCode})
              </p>
              <p>
                Card: {order.payment.transaction.creditCard.cardType} (
                {order.payment.transaction.creditCard.maskedNumber})
              </p>
            </div>
          </div>

          {/* RIGHT SIDE - Status Tracker */}
          <div className="flex flex-col justify-center">
            <div className="relative">
              <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gray-300"></div>
              {statusSteps.map((step, i) => {
                const active =
                  step.toLowerCase() === order.status.toLowerCase() ||
                  statusSteps.indexOf(step) <=
                    statusSteps.indexOf(
                      order.status.charAt(0).toUpperCase() +
                        order.status.slice(1).toLowerCase()
                    );
                return (
                  <div key={i} className="flex items-center mb-6 last:mb-0">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        active
                          ? "bg-blue-600 border-blue-600"
                          : "bg-white border-gray-400"
                      }`}
                    ></div>
                    <span
                      className={`ml-4 text-sm ${
                        active ? "text-blue-600 font-medium" : "text-gray-500"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}

              {/* Cancelled State */}
              {order.status.toLowerCase() === "cancelled" && (
                <div className="flex items-center mt-4">
                  <div className="w-4 h-4 rounded-full bg-red-600 border-red-600"></div>
                  <span className="ml-4 text-sm text-red-600 font-medium">
                    Cancelled
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Orders