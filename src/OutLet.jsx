import { BrowserRouter,Router,Routes } from "react-router"
import NavBar from "./NavBar"
import { Outlet } from "react-router"
function OutLet() {
  return (
    <div>
        <h1>My Peaple</h1>
     <OutLet/> 
     <NavBar/>
    </div>
  )
}

export default OutLet
