import {Link} from "react-router"
function Subjects(){
    
    const subjects = [
        {id:101, name:"Mathématiques"},
        {id:102, name:"Physique"},
        {id:103, name:"Informatique"},
    ]


    return(
        <>
            <p>Subjects</p>
            {
                subjects.map((subject)=>(
                    <p key={subject.id}>
                        <Link to={`/dashboard/subjects/${subject.id}`}>{subject.name}</Link>
                    </p>
                )

                )
            }
        </>
    )
}

export default Subjects