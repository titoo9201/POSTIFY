import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Createpost = () => {
    const navigate = useNavigate()
    const handlsubmit = async(e)=>{
        e.preventDefault()
        const formdata = new FormData(e.target)
        axios.post("http://localhost:3000/create-post",formdata).then((res)=>{
            navigate("/get-posts")

    }).catch((err)=>{
        console.log(err);
        
        alert("something went wrong")
    })
}
  return (
<section className='createpost'>
    <h1>create post</h1>
    <form onSubmit={handlsubmit}>
        <input type="file" name='image' accept='image/*' />
        <input type="text" name='caption' placeholder='enter caption' required />
        <button type='submit'>create post</button>
    </form>
</section>
  )
}

export default Createpost
