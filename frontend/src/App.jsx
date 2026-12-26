import {Routes,Route} from "react-router";
import {Dashboard,Home,Login,Register,Subjects,SubjectDetails,PageNotFound} from "./pages";
import DashboardLayout from "./layouts/DashboardLayout";
import Navbar from "./components/Navbar"
import './App.css'

function App() {

  return (
    <div>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        
        <Route path="/dashboard" element={<DashboardLayout/>}>          
            <Route index element={<Dashboard/>}/>
            <Route path="subjects" element={<Subjects/>}/>
            <Route path="subjects/:id" element={<SubjectDetails/>}/>          
        </Route>        
        
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
      
      
    </div>
  )
}

export default App
