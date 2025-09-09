import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
    const params = useParams()
    const [product,setProduct] = useState({});
    const [relatedProducts,setRelatedProducts] = useState([])

    //initial p details
    useEffect(() => {
        if(params?.slug) getProduct()
    
    },[params?.slug])
    //getProduct
    const getProduct = async () => {
        try {
            const {data} = await axios.get(`http://localhost:8080/api/v1/admin/product/get-product/${params.slug}`)
            setProduct(data?.product);
            getSimilarProduct(data?.product._id, data?.product.category);
        } catch (error) {
            console.log(error);
        }
    }
    //get similar products
    const getSimilarProduct = async (pid,cid) => {
        try {
            const {data} = await axios.get(`http://localhost:8080/api/v1/admin/product/related-product/${pid}/${cid}`);
            setRelatedProducts(data?.products);
        } catch (error) {
            console.log(error)
            
        }
    }
    return (
    <Layout>
        <div className='row container mt-3 text-center'>
            <div className="col-md-6">
                <img
                    
                    src={`http://localhost:8080/api/v1/admin/product/product-photo/${product._id}`}
                    className="card-img-top height=300px width=200px"
                    alt={product.name}
                    />
            </div>
            <div className="col-md-6 ">
        <h1 className='text-center'>Product Details</h1>
        <h6>Name : {product.name}</h6>
        <h6>Description : {product.description}</h6>
        <h6>Price : {product.price}</h6>
        <h6>Category : {product?.category?.name}</h6>
        <button className='btn btn-secondary ms-1'>ADD TO CART</button>
        
            </div>
        </div>
        <hr/>
        <div className="row">
            <h6>Similar products</h6>
            {relatedProducts.length < 1 && (<p className='text-center'>No Similar Products found</p>)}
            <div className="d-flex flex-wrap">
        {relatedProducts?.map((p) => (
              
                  
              
                <div className="card m-2" style={{ width: "18rem" }}>
                  <img
                    src={`http://localhost:8080/api/v1/admin/product/product-photo/${p._id}`}
                    className="card-img-top"
                    alt={p.name}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{p.name}</h5>
                    <p className="card-text">{p.description.substring(0,30)}</p>
                    <p className="card-text">$ {p.price}</p>
                    
                    <button className='btn btn-primary ms-1'>ADD TO CART</button>
                  </div>
                </div>
              
            ))}
              
            </div>
        </div>
    </Layout>
  )
}

export default ProductDetails