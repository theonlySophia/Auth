import {register, login} from '../controllers/auth.js';
import express from 'express';
import validateUser from '../middlewares/validator.js';

const authRouter = express.Router();

authRouter.route('/register').post(validateUser, register);
authRouter.route('/login').post(login);

export default authRouter;