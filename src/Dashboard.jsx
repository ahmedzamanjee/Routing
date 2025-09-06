import React from "react";
import Navbar from "./Navbar";
import { useEffect, useState } from 'react';

function  Dashboard(){
   const [data, setData] = useState(null);

  let fetchAPI = async () => {
    try {
      let res = await fetch('https://dummyjson.com/products');
      let jsonData = await res.json();
      setData(jsonData);
      console.log(jsonData); 
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAPI();
  }, []);

return(
    <>
  <Navbar/>
  <h1 style={{ textAlign: 'center', fontSize: 'x-large', fontWeight: 'bolder' }}>
                API FETCHING
              </h1>
              <br />

              <div className=" parentmost w-screen h-auto parent">
                {data ? (
                 <div className="parentmost2">
  {data.products.map((product) => (
    <div 
      key={product.id}
      className="user-card"
    >
      <h2>{product.title}</h2>
      <p>DESCRIPTION: {product.description}</p>
      <p>CATEGORY: {product.category}</p>
      <p>PRICE: {product.price}</p>
      <img className="img" src={product.images[0]} />
    </div>
  ))}
</div>

                ) : (
                  <h2 className=" loadingtext text-center">Loading users...</h2>
                )}
              </div>
              </>

    )
}

export default Dashboard;