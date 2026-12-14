import {Outlet} from "react-router";

import '../App.css'

function DashboardLayout(){
    return (
        <>
          <h1>Espace étudiant</h1>
          <Outlet/>
        </>

    )
}
export default DashboardLayout