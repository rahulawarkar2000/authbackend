const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async(req, res)=>{
        try{
            
            const {name,email,password} = req.body;
            

            const existinguser = await User.findOne({email});
            if(existinguser){
                return res.status(400).json({message:"user allready exists"});
            }

            const hashedPassword = await bcrypt.hash(password ,10);

            const newUser = new User({
                name,
                email,
                password:hashedPassword
            });

            await newUser.save();

            res.status(201).json({message:"user registered successfully"});
        }
        catch(err){
            res.status(500).json({message:"server error", error:err.message});
        }
}

exports.loginUser = async (req ,res)=>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message:"invalid credentials"});
        }

        // compere password
        const ismatch = await bcrypt.compare(password ,user.password); 
        if(!ismatch){
            return res.status(400).json({message: "invalid credentials"});
        }
        const token = jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn: "1d"});
        res.json({message:"login successfully", token});
        }catch(error){
            res.status(500).json({error : error.message});
    }
};