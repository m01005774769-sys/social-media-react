import { Outlet } from "react-router-dom";
import { NavbarCom } from "./Navbar";



export default function Layout() {
  return (
    <div>
     <NavbarCom></NavbarCom>
     <div className="container">
      <Outlet></Outlet>
   
     </div>
    </div>
  )
}
