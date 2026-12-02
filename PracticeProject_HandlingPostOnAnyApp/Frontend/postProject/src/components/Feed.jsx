import React, { useState,useEffect } from 'react';
import axios from 'axios'

const Feed = () => {

  const [post, setPost] = useState([
    {
      _id: "1",
      image: "",
      caption: " "
    }
  ]);
 
useEffect(()=>{
 axios.get("http://localhost:3000/post")
   .then((res)=>{
    console.log(res.data)
     setPost(res.body.post)
   })
  },[])
  

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      {post.map((e) => (
        <div key={e._id} className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden mb-5">

          <img
            src={e.image}
            alt="Post"
            className="w-full h-64 object-cover"
          />

          <div className="p-4">
            <p className="text-gray-700 text-base">
              {e.caption}
            </p>
          </div>

        </div>
      ))}

    </div>
  );
};

export default Feed;