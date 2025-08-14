const mongoose=require("mongoose")
const Imported=require("./data.js")
const Listing=require("../models/listing.js")

main().then((res)=>{console.log("connection to DB")}).catch((err)=>{console.log(err)})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDb=async ()=>{
    await Listing.deleteMany({})
    Imported.data=Imported.data.map((obj)=>({...obj,owner:"67508e7dcdf27ee723752e5b"}))
    await Listing.insertMany(Imported.data)
    console.log("data was initialized")
}

initDb()