const User = require("../models/User")

function validateFileds(firstName, lastName, email, password){
    const invalidFields = !firstName || !lastName || !email || 
               typeof firstName !== "string"|| typeof lastName !== "string" || typeof email !== "string" 
        if(invalidFields){
            return "les champs doivent etre completer ou de type caracteres"
        }
        const cleanFields = firstName.trim()!=="" && lastName.trim()!=="" && email.trim()!=="" ;
        if(!cleanFields){
            return "un des champs est vide"
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.trim())){
            return "email invalide"
        }
        if(! password || typeof password !=="string" || password.trim()===""){
            return "password doit etre completer"
        };
        if(password.length<8){
            return "mot de passe trop court"
        };
        return null

        // return res.status(200).json({message:"donnee reçues", "lastName":lastName,"firstName":firstName,"email":email});

}

async function register(req,res){
    try{
        const {firstName, lastName, email, password} = req.body;

        const error = validateFileds(firstName, lastName, email, password);
        if(error){
            return res.status(400).json({message:error})
        }else{
            return res.status(200).json({message:"donnee reçues", "lastName":lastName,"firstName":firstName,"email":email});
        }


    }catch(err){
        return res.status(500).json({message:"erreur dans register"})

    }

}
module.exports = register

/**
function validateFileds(req,res,firstName, lastName, email, password){
    const invalidFields = !firstName || !lastName || !email || 
               typeof firstName !== "string"|| typeof lastName !== "string" || typeof email !== "string" 
        if(invalidFields){
            return res.status(400).json({message:"les champs doivent etre completer ou de type caracteres"})
        }
        const cleanFields = firstName.trim()!=="" && lastName.trim()!=="" && email.trim()!=="" ;
        if(!cleanFields){
            return res.status(400).json({message:"un des champs est vide"})
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.trim())){
            return res.status(400).json({message:"email invalide"})
        }
        if(! password || typeof password !=="string" || password.trim()===""){
            return res.status(400).json({message:"password doit etre completer"})
        };
        if(password.length<8){
            return res.status(400).json({message:"mot de passe trop court"})
        };

        return res.status(200).json({message:"donnee reçues", "lastName":lastName,"firstName":firstName,"email":email});

}
         */