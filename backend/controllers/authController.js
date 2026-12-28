const User = require("../models/User")
const bcrypt =require("bcrypt");
const {validateFieldsLogin,validateFieldsRegister}= require('../utils/validatefields')

async function register(req,res){
    try{
        const {firstName, lastName, email, password} = req.body;
        
        const error = validateFieldsRegister(firstName, lastName, email, password);
        if(error){
            return res.status(400).json({message:error})
        }
        
        const cleanEmail = email.trim().toLowerCase();
        const verifSiEmailExisteDansBD = await User.findOne({email:cleanEmail})
        if(verifSiEmailExisteDansBD){
            return res.status(409).json({message:"email déjà existant dans BD"})
        }
        // hascherle mot de passe
        const passwordHash = await bcrypt.hash(password,10)
        
        // construire le new user
        const preparerLeNewUser = {
            firstName:firstName.trim(),
            lastName:lastName.trim(),
            email:cleanEmail,
            passwordHash
        }
        
        // enregitrement dans BD
        const createdUser = await User.create(preparerLeNewUser)      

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
async function login(req,res){
    try{
        const {email,password}=req.body
        const error = validateFieldsLogin(email, password);
        if(error){
            return res.status(400).json({message:error})
        }

        const cleanEmail = email.trim().toLowerCase();
        const user = await User.findOne({email:cleanEmail});
        if (!user) {
            return res.status(401).json({message:"Email ou mot de passe incorect"})
        }
    // verfication du mot de passe: 
    const isPasswordValid = await bcrypt.compare(password,user.passwordHash);
    if(!isPasswordValid){
        return res.status(401).json({message:"Email ou mot de passe incorrect"})
    }



        return res.status(200).json({message:"Connection réussie", user:{
            _id:user._id,
            firstName:user.firstName,
            lastName:user.lastName,
            email:user.email,
            role:user.role
        }})

    }catch(err){
        
        return res.status(500).json({message:"erreur lors de la connection"})


    }
}

module.exports = {login,register}

