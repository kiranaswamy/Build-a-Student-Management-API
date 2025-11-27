let mysql = require('mysql2');


const connection = mysql.createConnection({
    host:'localhost',
    user:"root",
    password:"Kiran@123",
    database:"demo"
})

connection.connect((err)=>{
    if(err){
        console.log('Error');
        return
    }
    console.log('Connection sucssessful')

    const userTable = `create table IF NOT EXISTS Student(
   id INT AUTO_INCREMENT PRIMARY KEY,
   name VARCHAR(20),
   email VARCHAR(50),
   age INT )`

   connection.query(userTable,(err,res)=>{
    if(err){
        console.log(err);
        connection.end();
        return;
    }
    console.log('User table created')
   })
})

module.exports  = connection;