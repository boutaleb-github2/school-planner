import {useState} from "react";

function Register(){
    const [formData,setFromData] = useState({
        firstName:"",
        lastName:"",
        email:"",
        password:""
    }) 
    
    return(
        <>
            <form>
            <p>Créer un compte</p>
            <label htmlFor="idFirstName">Prénom</label>
            <input type="text" id="idFirstName" value={formData.firstName} onChange={}/>

            </form>
        </>
    )
}

export default Register


////////////////////////////////////////////////
import {useState} from "react";
//import User from "../"

function Register(){
    const [inscription,setInscription]=useState({email:"",password:""});
      const [error,setError] = useState({"errorEmail":"","errorPassword":""});
      const [succesMessage,setSuccesMessage] = useState("");
    const handleSubmit = async (e)=>{
         e.preventDefault();
        try{         
          setSuccesMessage("");
          const nouvelleErreurs = {
            errorEmail:"",
            errorPassword:""
          } 
          if(inscription.email===""){
            nouvelleErreurs.errorEmail="Email is required";
          }else if(!inscription.email.trim().includes("@")){
            nouvelleErreurs.errorEmail="Invalid Email !"
          }
          if(inscription.password===""){
            nouvelleErreurs.errorPassword="Password is required";
          }else if(inscription.password.length<8){
            nouvelleErreurs.errorPassword="Invalid password (8 caractères) !"
          }

            setError(nouvelleErreurs);
          if(nouvelleErreurs.errorEmail !=="" || nouvelleErreurs.errorPassword !==""){
            return
        }
       
        const response = await fetch(
            "http://localhost:3001/api/auth/register",
            {
                method:"POST",
                headers:{
                    "Content-type":"application/json"
                },
                credentials:"include",
                body:JSON.stringify(inscription)
            });
            const data = await response.json();
            if(!response.ok){
                setError((prev)=>({
                    ...prev,errorEmail:data.message
                }))
                 console.log(data.message);

            }else{
                setInscription({email:"",password:""});
                setError({errorEmail: "",errorPassword: ""});
                setSuccesMessage(data.message);
                console.log(data.message);
            }
        }catch(err){
            console.error("erreur serveur : ",err)

        }        
    }
    const handleChange = (e)=>{
        const {name,value} = e.target;
        setInscription((prev)=>({
            ...prev,[name]:value
        }))
    }

    return (
        <>            
            <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="idInput">Email</label>
                <input id="idInput" name="email" type="email" value={inscription.email} onChange={handleChange}/>
                 {(error.errorEmail.length!==0 )&&<p style={{backgroundColor:"orange",color:"green"}}> {error.errorEmail}</p>}               
                <label htmlFor="idPassword">Password</label>
                <input id="idPassword" name="password" type="password" value={inscription.password} onChange={handleChange}/>
                {(error.errorPassword.length!==0)&&<p style={{backgroundColor:"orange",color:"green"}}>{error.errorPassword}</p>}
                <button type="submit">Sign up</button>
            </form> 
            {succesMessage&&<p style={{backgroundColor:"orange",color:"green"}}>{succesMessage}</p>}           
        
        </>
    )
}
export default Register