import jwt from 'jsonwebtoken';
import { StatusCodes } from 'http-status-codes';

const authMiddleware = async(req, res, next) => {
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(StatusCodes.UNAUTHORIZED).json({msg: "invalid credentials"})
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const {userId, name} = decoded;
        req.user = {userId, name};
        next();
    }catch(err){
        return res.status(StatusCodes.UNAUTHORIZED).json({msg: "authentication invalid"})

    }
}

export default authMiddleware;