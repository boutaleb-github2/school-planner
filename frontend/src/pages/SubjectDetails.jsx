
import {useNavigate,useParams} from "react-router";
function SubjectDetails(){
    const {id}=useParams();
    console.log("userParams_id",typeof id)
    const navigate = useNavigate();
    return(
        <>
            <p>Détails de la matière</p>
            <p>Identifiant récupéré : {id}</p>
            <button onClick={()=>navigate("/dashboard/subjects")}>Retour au détails</button>
        </>
    )
}

export default SubjectDetails