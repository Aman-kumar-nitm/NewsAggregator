const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan=require('morgan');
const connectDB=require('./config/db.js')
const helmet = require("helmet");



dotenv.config();


const app = express();

app.use(helmet());
app.use(morgan('tiny'));
app.use(
  cors({
    origin: process.env.CLIENT_URL, 
   
    credentials: true, 
  })
);

app.use(express.json());




// Routes
const NewsRouter=require('./routes/NewsRoutes.js')
app.use('/api/news',NewsRouter);
//start the server
const PORT = process.env.PORT || 5000;
const start=async()=>{
    try {
        await connectDB(process.env.MONGO_URL);
        app.listen(PORT,()=>{ console.log(`server is listening on Port:${PORT}`);})
       
    } catch (error) {
        console.log('Unable to Start Server')
        console.error(error);
        process.exit(1);
    }
}
start();
