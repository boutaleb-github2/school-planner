
const express = require("express");
const cors = require('cors');
const app = express();

const testRoutes = require("./routes/testRoutes")

app.use(express.json())
app.use(cors())

app.use('/api/test', testRoutes)

app.listen('3001',()=> console.log('api démarré sur le serveur 3001'))
