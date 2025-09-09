import React from 'react'
import Layout from '../components/Layout'
import { Link } from 'react-router-dom'
Link
const Pagenotfound = () => {
  return (
    <Layout>
        <div  className='flex'>
            <h1>404</h1>
            <h2>Oops ! Page Not Found</h2>
            <Link to="/">Go Back </Link>
        </div>
    </Layout>
  )
}

export default Pagenotfound