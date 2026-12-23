const mongoose= require('mongoose');


async function connectDB(){

    await mongoose.connect("mongodb+srv://yt:G7eFFHeleLMjycMK@yt-backend.wgyuywf.mongodb.net/project-1")

    console.log("Database connected successfully")
}

module.exports=connectDB;