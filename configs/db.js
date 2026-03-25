const mysql=require('mysql2');
const mysqlconnection=mysql.createConnection({
        user:process.env.DB_USER,
        host:process.env.DB_HOST,
        password:process.env.DB_PASSWORD,
        database:process.env.DB_NAME,
        dateStrings:true
});
mysqlconnection.connect((err)=>{
    if(err){
        console.log("connection problem in mysql");
    }else{
        console.log("Mysql Successfully connect..");
    };
    
});

module.exports=mysqlconnection;