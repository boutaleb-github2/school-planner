const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8"]);


async function connectBD (){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MOngodb connected");

    }catch(e){
        console.error("Mongodb error : ",e.message);
        throw e

    }
    
}

module.exports = connectBD;
