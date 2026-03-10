import User from '../models/user.js';
import { StatusCodes} from 'http-status-codes';

const register = async(req, res)=>{
    const {name, email, password} = req.body;
    if(!name || !email || !password){
        return res.status(StatusCodes.BAD_REQUEST).json({msg: "please enter valid details"})
    }
    const user = await User.create({...req.body})
    const token = user.createJWT();
    res.status(StatusCodes.CREATED).json({user, token})
}

const login = async(req,res)=>{
    const {email, password} = req.body;
    if(!email || !password){
        return res.status(StatusCodes.BAD_REQUEST).json({msg: "please enter valid details"})
    }
    const user = await User.findOne({email})
    if(!user){
        return res.status(StatusCodes.UNAUTHORIZED).json({msg: "invalid credentials"})
    }
    const isPasswordCorrect = await user.comparePassword(password);
    if(!isPasswordCorrect){
        return res.status(StatusCodes.UNAUTHORIZED).json({msg: "invalid credentials"})
    }
    const token = user.createJWT();
    res.status(StatusCodes.OK).json({user:{name: user.name}, token})
    
}
export {register, login}