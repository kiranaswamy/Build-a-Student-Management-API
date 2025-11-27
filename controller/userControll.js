const db = require('../utilitis/db-connections');


const addEntities = (req,res)=>{
const {name,email,age} = req.body;
const insertQuery = `INSERT INTO Student(name,email,age) VALUES(?,?,?)`;

db.execute(insertQuery,[name,email,age],(err)=>{
    if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        db.end()
        return;
    }
    console.log('Value has been inserted');
    res.status(200).send(`user name ${name} succsesfully added`)
})
}

const updating = (req,res)=>{
const {id} = req.params;
const {name,email} = req.body;
const updateQuery = `UPDATE Student SET name = ? ,email = ? WHERE id = ?`;

db.execute(updateQuery,[name,email,id],(err,result)=>{
    if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        db.end()
        return;
    }
    if(result.affectedRows === 0){
        res.status(404).send('Student not found')
    }
    res.status(200).send(`user has been updated`)
})
}

const delet = (req,res)=>{
    const {id} = req.params;
    const deleteQuery ='DELETE from Student WHERE id = ?';

    db.execute(deleteQuery,[id],(err,result)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }
        if(result.affectedRows === 0){
            res.status(404).send('Student not found');
            return;
        }
        res.status(200).send(`user with ID ${id} is deleted`)
    })
}

module.exports = {
    addEntities,updating,delet
}