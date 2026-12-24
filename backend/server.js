
//MONGO_URI=mongodb+srv://habib:fWUzqMWHNk04Zxow@cluster0.j6vpepb.mongodb.net/?appName=Cluster0
const express = require("express");
require('dotenv').config();
const cors = require('cors');
const app = express();
// const dns = require("dns");

// dns.setServers(["8.8.8.8"]);

const PORT = process.env.PORT || 3001;
const connectBD = require("./config/db")
app.use(express.json())
app.use(cors())

app.use('/api/test', require("./routes/testRoutes"));
app.use("/api/auth",require("./routes/authRoutes"))

async function startServer(){
    try{
        await connectBD();
        app.listen(PORT,()=> console.log(`api démarré sur le serveur ${PORT}`))

    }catch(err){
        console.error("erreur lors de la connection à BD",err.message);
        process.exit(1);
    }
}
startServer();


