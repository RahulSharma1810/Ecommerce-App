import React from 'react'
import Header from './Header'
import Footer from './Footer'
import {Helmet} from "react-helmet";
import  { Toaster } from 'react-hot-toast';

const Layout = ({children}) => {
  return (
    <div>
        <Helmet>
                <meta charSet="utf-8" />
                <title>My Title</title>
                
            </Helmet>
        <Header/>
        <main style={{minHeight: "80vh"}}>
          <Toaster />
        {children}
        </main>
        <Footer/>
    </div>
  )
}

export default Layout