const express = require('express')
const { ServerConfig } = require('./src/config')
const mainRoutes = require("./src/routes")
const { Utility } = require('./src/utils/common')
const app = express()
const CORS = require('cors')
// Enable CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

app.use(express.json())
app.use(CORS())

app.use("/", mainRoutes )
console.log(Utility.encryptedPassword('moond@12345'));


app.listen(ServerConfig.PORT, () => {
    console.log(`Server is running on ${ServerConfig.PORT}`);
});

