const mongoose=require('mongoose')
let connection=async()=>{
    try{
        await mongoose.connect(process.env.MONGODBURL)
        console.log("DB CONNECTED")
    }
    catch (error){
        console.log(error.message)
        process.exit(0)
    }
}
module.exports=connection;


