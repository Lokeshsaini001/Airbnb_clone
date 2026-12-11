require('dotenv').config()
const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");

const MONGO_URL=process.env.ATLASDB_URL;
console.log(process.env.ATLASDB_URL)
main().then(()=>{
    console.log("connected to DB");
})
    .catch((err)=>{
        console.log(err);
    });
async function main(){
    await mongoose.connect(MONGO_URL);
}
 
const initDB=async ()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"6aa9323dfb274d58d4c3941d"}));
    await Listing.insertMany(initData.data);
    console.log("data initialize");
};
initDB();