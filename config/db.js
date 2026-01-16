const mongoose = require('mongoose');
require('dotenv').config({quiet:true});
const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("mongodb Connected");
    }catch(err){
        console.error("mongodb not connected", err);
    }
}
module.exports = connectDB;