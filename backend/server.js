

const express = require("express");
require('dotenv').config();
const cors = require('cors');
const app = express();

const PORT = process.env.PORT || 3001;
const connectBD = require("./config/db")
app.use(express.json())
app.use(cors())
/** avec credentials dans le frontend, cors prend une autorisation explicite 
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
*/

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


