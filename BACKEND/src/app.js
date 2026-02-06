const express = require("express")
const PostModel = require("./models/post.model")
const multer = require("multer")
const uploadimage = require("./services/storage.services")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())
const upload = multer({
    storage:multer.memoryStorage()
})
app.post("/create-post",upload.single("image"),async(req,res)=>{ 
    const result = await uploadimage(req.file.buffer)
    const post =  await PostModel.create({
        image:result.url,
        caption:req.body.caption
    })
   return res.status(201).json({
        message:"post created successfully",
        post
    })

})
app.get("/get-posts",async(req, res)=>{
const post = await PostModel.find()
return res.status(200).json({
    message:"posts fetched successfully",
    post
})
})
app.get("/",(req,res)=>{
    res.send("welcome to postify")
})

module.exports=app