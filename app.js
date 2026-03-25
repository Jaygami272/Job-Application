require('dotenv').config();
const express=require('express');
const app=express();
const router=express.Router();
app.set('view engine','ejs');
app.use(express.static('public'));
app.use(router);
app.use(express.urlencoded({extended:true}));
const mainRouter=require('./routers/mainRouter');
require('./configs/db');

app.use('/',mainRouter);



app.listen(process.env.PORT,(err)=>{
    console.log("server running..");
});