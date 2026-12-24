const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8"]);


async function connectBD (){
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            dbName: process.env.DB_NAME || "test"
        });
        console.log("MOngodb connected");
        console.log("MongoDB connecté");
console.log("Base utilisée :", mongoose.connection.name)

    }catch(e){
        console.error("Mongodb error : ",e.message);
        throw e

    }
    
}

module.exports = connectBD;
