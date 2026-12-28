function validateFieldsRegister(firstName, lastName, email, password){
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
        if(password.length<4){
            return "mot de passe trop court"
        };
        return null
}
function validateFieldsLogin(email, password){
    const invalidFields = !email || typeof email !== "string" 
        if(invalidFields){
            return "les champs doivent etre completer ou de type caracteres"
        }
        const cleanFields = email.trim()!=="" ;
        if(!cleanFields){
            return "le champ email est vide"
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.trim())){
            return "email invalide"
        }
        if(! password || typeof password !=="string" || password.trim()===""){
            return "password doit etre completer"
        };
    return null
}
module.exports = {validateFieldsRegister,validateFieldsLogin}

