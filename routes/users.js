import {getAllUsers, getUser, createNewUser, updateNewUserById, deleteNewUserById} from '../controller/users.js'
import express from 'express'

const router = express.Router();

router.get('/users', getAllUsers);
router.get('/users/:id', getUser);
router.post('/user', createNewUser);
router.put('/user/:id', updateNewUserById);
router.delete('/user/:id', deleteNewUserById);


export default router;
