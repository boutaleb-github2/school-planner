import {NavLink} from "react-router";
import '../App.css'

function Navbar(){
    return(
        <div>
            <NavLink to="/" className={({isActive})=> isActive ? "actif nav" : "nav"}>Home</NavLink>
            <NavLink to="/login" className={({isActive})=> isActive ? "actif nav" : "nav"}>Login</NavLink>
            <NavLink to="/register" className={({isActive})=> isActive ? "actif nav" : "nav"}>Register</NavLink>
            <NavLink to="/dashboard" className={({isActive})=> isActive ? "actif nav" : "nav"}>Dashboard</NavLink>
            <NavLink to="/dashboard/subjects" className={({isActive})=> isActive ? "actif nav" : "nav"}>Matiéres</NavLink>
        </div>        
    )

}

export default Navbar