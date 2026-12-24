const User = require("../models/User")
const bcrypt =require("bcrypt");
const validateFields= require('../utils/validatefields')

async function register(req,res){
    try{
        const {firstName, lastName, email, password} = req.body;
        
        const error = validateFields(firstName, lastName, email, password);
        if(error){
            return res.status(400).json({message:error})
        }
        
        const cleanEmail = email.trim().toLowerCase();
        const existEmail = await User.findOne({email:cleanEmail})
        if(existEmail){
            return res.status(409).json({message:"email existant"})
        }
        // hascherle mot de passe
        const passwordHash = await bcrypt.hash(password,10)
        
        // construire le new user
        const prepationUser = {
            firstName:firstName.trim(),
            lastName:lastName.trim(),
            email:cleanEmail,
            passwordHash
        }
        
        // enregitrement dans BD
        const createdUser = await User.create(prepationUser)

        return res.status(201).json({message:"donnee enregistree", user:{
            _id:createdUser._id,
            firstName:createdUser.firstName,
            lastName:createdUser.lastName,
            email:createdUser.email,
            role:createdUser.role
        } });
      
    }catch(err){
         if(err.code===11000){
            return res.status(409).json({"message":"cet email existe déjà ! "})
        }
        return res.status(500).json({message:"erreur dans register"})
    }
}

module.exports = register

