const {ImageKit} = require("@imagekit/nodejs")


const imagekit = new ImageKit({
    urlEndpoint:process.env.urlEndpoint,
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
})


async function uploadimage(buffer){
    try{
        const response= await imagekit.files.upload({
            file:buffer.toString("base64"),
            fileName:"image.jpg"
        })
        return response
    } catch(error){
        console.log("Image upload error:", error.message);
        throw error;
    }
}

module.exports=uploadimage