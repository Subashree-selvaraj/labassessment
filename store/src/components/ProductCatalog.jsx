import React from 'react'
import {useEffect,useState} from 'react'
import './ProductCatalog.css'
function ProductCatalog() {
  const [products, setProducts] = useState([])
  
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
      .then(res=>res.json())
      .then(data=>setProducts(data))
      .catch(err=>console.error('Error fetching products:', err))
  },[])

  return (
    <div className="container">
      <h1>Product Catalog</h1>
      <div className="row">
        {products.map(product => (
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <img src={product.image} className="card-img" alt={product.name} />
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">${product.price}</p>
                <p className="card-description">
  {product.description.split('.')[0]}
  {product.description.split('.').length > 1 ? '...' : ''}
</p>

                
                <a href={`/product/${product.id}`} className="btn btn-primary">View Details</a>
              </div>
            </div>
          </div>
        ))}
        
      </div>
    </div>
    

  )
}

export default ProductCatalog