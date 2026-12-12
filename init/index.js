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
    initData.data=initData.data.map((obj)=>({...obj,owner:"6b1bf16c02d323192ddfaf43"}));
    await Listing.insertMany(initData.data);
    console.log("data initialize");
};
initDB();