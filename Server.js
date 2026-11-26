const express = require('express');
const app = express();
const router=require('./Routers/IntegrateIQUserRouter');
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT || 6000;
const ErrorHandler = require('./utils/ErrorHandler');



app.use(express.json());
app.use('/user',router);
app.use(ErrorHandler);

app.listen(port,()=>{
    console.log(`Server is started on port ${port}`);
})
