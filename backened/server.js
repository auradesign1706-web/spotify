require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db');

const dns = require('dns')
dns.setServers([
    '1.1.1.1',
    '0.0.0.0'
])


connectDB();




app.listen(3000,()=>{
    console.log("server is running on port 3000");
})