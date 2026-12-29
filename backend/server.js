

const express = require("express");
require('dotenv').config();
const cors = require('cors');
const session = require("express-session")
const app = express();

const PORT = process.env.PORT || 3001;
const connectBD = require("./config/db")
app.use(express.json())
//app.use(cors()) dès que nous utilisons express-session et nous utilisons les cookies , on utilise cors() avec credentials
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60
    }
}))

// declaration des routes 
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


