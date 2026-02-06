const mongoose = require("mongoose")

async function connectDB(){
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("database connected succesfully");
    
}


module.exports=connectDB    