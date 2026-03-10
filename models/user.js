import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    name: { type: String, 
        required: [true, 'Name is required'],
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [50, 'Name must be less than 50 characters long']},

    email: { type: String,
        required: [true, 'Email is required'],
         unique: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please enter a valid email address'] },

    password: { type: String,
         required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long'],
         maxlength: [12, 'Password must be less than 12 characters long'] }
})

// pre-save hook to hash password before saving to database
userSchema.pre('save', async function(){
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
})

//compare password method to compare entered password with hashed password in database
userSchema.methods.comparePassword = async function (userPassword){
    const isMatch = await bcrypt.compare(userPassword, this.password);
    return isMatch;
}

// generate token with JWT
userSchema.methods.createJWT = function(){
    return jwt.sign({userId: this._id, name: this.name}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_LIFETIME})
}

const User = mongoose.model('User', userSchema);
export default User;