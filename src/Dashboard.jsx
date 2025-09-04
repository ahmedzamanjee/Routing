import React from "react";
import Navbar from "./Navbar";
import { useEffect, useState } from 'react';

function  Dashboard(){
   const [data, setData] = useState(null);

  let fetchAPI = async () => {
    try {
      let res = await fetch('https://dummyjson.com/users');
      let jsonData = await res.json();
      setData(jsonData);
      console.log(jsonData); // Check full API response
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
                  <div className="parentmost2 grid grid-cols-3 gap-4 p-4">
                    {data.users.map((user) => (
                      <div 
                        key={user.id}
                        className=" border border-gray-500 rounded-xl p-4 shadow-md hover:shadow-lg transition"
                      >
                        <h2 className="font-bold text-lg">{user.firstName} {user.lastName}</h2>
                        <p>EMAIL: {user.email}</p>
                        <p>AGE: {user.age}</p>
                        <p>PHONE: {user.phone}</p>
                        <p><img src= {user.image}></img></p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <h2 className="text-center">Loading users...</h2>
                )}
              </div>
              </>

    )
}

export default Dashboard;