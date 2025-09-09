import React from 'react'
import AdminMenu from '../../components/Layout/AdminMenu'
import Layout from '../../components/Layout'
const User = () => {
  return (
     <Layout title={"Dashboard - Create Users"}>
      <div className="container-fluid mt-5">
       <div className='row'>
        <div className='col-md-3'>
          <AdminMenu/>
        </div>
        <div className='col-md-9'>
          <h1>All Users</h1>
        </div>
      </div>
      </div>
    </Layout>
  )
}

export default User