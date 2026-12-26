import {useState} from "react";
import "./Register.css"

function Register(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData,setFormData] = useState({
        firstName:"",
        lastName:"",
        email:"",
        password:""
    }) 
    const handleChange = (e)=>{
        const {name,value} = e.target;
        setFormData((prev)=>({
            ...prev,[name]:value
        }))


    }
    const handleSubmit = async (e)=>{
        e.preventDefault();
        
        try {
            setLoading(true);
            setError("");
            setSuccess("");


            const response = await fetch(
            "http://localhost:3001/api/auth/register",
            {
                method:"POST",
                headers:{
                    "Content-type":"application/json"
                },
                // credentials:"include",
                body:JSON.stringify(formData)
            });
            const data = await response.json();

            if(!response.ok){
                setError(data.message)
                console.log("erreur, data.message : ",data.message)
            }else{
                setSuccess(data.message);
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    password: ""
                });
                console.log("success, data.message : ",data.message)
            }            
        } catch (error) {
            setError(error.message);
            console.log("Dans le catch, erreur : ",error.message)
        }finally{
            setLoading(false)
        }
    }
    
    return (
    <div className="register-page">

        <form className="register-form" onSubmit={handleSubmit}>

            <h1>Créer un compte</h1>
            <p className="register-subtitle">
                Bienvenue sur School Planner
            </p>

            {(error || success) && (
                <p className={error ? "message-error" : "message-success"}>
                    {error || success}
                </p>
            )}

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="idFirstName">Prénom</label>
                    <input
                        type="text"
                        name="firstName"
                        id="idFirstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Adam"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="idLastName">Nom</label>
                    <input
                        type="text"
                        name="lastName"
                        id="idLastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Martin"
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="idEmail">Adresse email</label>
                <input
                    type="email"
                    name="email"
                    id="idEmail"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="adam@example.com"
                />
            </div>

            <div className="form-group">
                <label htmlFor="idPassword">Mot de passe</label>
                <input
                    type="password"
                    name="password"
                    id="idPassword"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Votre mot de passe"
                />
            </div>

            <button type="submit" disabled={loading}>
                {loading ? "Inscription en cours..." : "S'inscrire"}
            </button>

        </form>

    </div>
);
}

export default Register

/**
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
 */