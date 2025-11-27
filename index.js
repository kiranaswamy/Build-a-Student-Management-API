const express = require('express');

const app = express();

const userRouter = require('./route/userRoute');
const db = require('./utilitis/db-connections');

app.get('/',(req,res)=>{
    res.send('server is created')
})
app.use(express.json());

app.use('/students',userRouter)
app.listen(3000,()=>{
    console.log('server is running')
})