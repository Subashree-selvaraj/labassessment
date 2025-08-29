import React from 'react'
import  {useEffect,useState} from 'react'
import {useParams} from 'react-router'
import './ProductDetail.css'
function ProductDetail() {
  const {id} =useParams()
  const [product,setProduct]=useState(null)
  useEffect(()=>{
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res=>res.json())
      .then(data=>setProduct(data))
      .catch(err=>console.error('Error fetching product details:', err))
  },[])
  if (!product) return <div>Loading...</div>
  return (
    <div className="container">
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width={150} />
      <p>Price: ${product.price}</p>
      <p className="pdescription">{product.description}</p>
      <p className="pcategory">Category: {product.category}</p>
    </div>
  )
}

export default ProductDetail