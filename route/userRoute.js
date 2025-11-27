const express = require('express');
const route = express.Router();

const userController = require('../controller/userControll')

route.post('/add',userController.addEntities)
route.put('/update/:id',userController.updating)
route.delete('/delete/:id',userController.delet)

module.exports = route;