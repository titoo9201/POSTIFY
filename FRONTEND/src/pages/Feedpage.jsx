import React, { useState,useEffect } from "react";
import axios from "axios";

const Feedpage = () => {
  const [posts, setPosts] = useState([]);
   
useEffect(()=>{
    axios.get("http://localhost:3000/get-posts").then((res)=>{
   setPosts(res.data.post)

    })

},[])
  return (
    <section className="feedpage">
      <h2>Postify Feed ✨</h2>

      {posts.length > 0 ? (
        <div className="feed-container">
          {posts.map((post) => (
            <div className="post-card" key={post._id}>
              <img src={post.image} alt={post.caption} />
              <p>
                <span>@User:</span> {post.caption}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <h1 className="nopost">No posts found 🚫</h1>
      )}
    </section>
  );
};

export default Feedpage;
